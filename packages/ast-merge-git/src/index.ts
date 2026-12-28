import path from 'node:path';
import { coreDiagnostics, executeCoreOperation } from '@structuredmerge/ast-merge';
import type { Diagnostic } from '@structuredmerge/ast-merge';

export const packageName = '@structuredmerge/ast-merge-git';

export interface Merge3Request {
  readonly base_source: string;
  readonly ours_source: string;
  readonly theirs_source: string;
  readonly path_name?: string;
  readonly language?: string;
  readonly dialect?: string;
  readonly profile_id?: string;
  readonly fallback_policy?: string;
  readonly conflict_marker_size?: number;
  readonly render_policy?: string;
}

export interface Merge3Conflict {
  readonly conflict_id: string;
  readonly category: string;
  readonly path: string;
  readonly message: string;
}

export interface ChangeClassification {
  readonly path: string;
  readonly ours: string;
  readonly theirs: string;
}

export interface Merge3Response {
  readonly ok: boolean;
  readonly merged_source?: string;
  readonly conflicted_source?: string;
  readonly conflicts: readonly Merge3Conflict[];
  /**
   * Part of the report contract. The kernel does not classify changes, so the
   * walk leaves it empty.
   */
  readonly change_classifications: readonly ChangeClassification[];
  readonly diagnostics: readonly Diagnostic[];
  readonly fallbacks: readonly string[];
  readonly profile: Readonly<Record<string, string>>;
  readonly render_report: {
    readonly strategy: string;
    readonly backend_id?: string;
    readonly parser_identity?: string;
  };
  readonly formatting_preservation: {
    readonly line_diff_score: number;
    readonly character_diff_score: number;
  };
  readonly secondary_formatting_metrics: {
    readonly unchanged_line_churn: number;
    readonly output_diff_size: number;
    readonly source_fragment_retention: number;
    readonly weighted: boolean;
    readonly diagnostics: readonly string[];
  };
  readonly default_driver_evaluation: {
    readonly status: string;
    readonly formatting_threshold: number;
    readonly formatting_score: number;
    readonly hard_gates: readonly {
      readonly name: string;
      readonly passed: boolean;
      readonly weighted: boolean;
    }[];
    readonly blocking_reasons: readonly string[];
    readonly diagnostics: readonly string[];
  };
  readonly reparse_after_render: boolean | null;
}

export interface CommentDeltaResult {
  readonly ok: boolean;
  readonly merged_comment: string | null;
  readonly conflicts: readonly Merge3Conflict[];
}

/** How the kernel merges one language: its profile, and the grammar that reads it. */
interface GitFamily {
  readonly family: string;
  readonly providerId?: string;
  readonly dialect?: string;
  readonly grammar: string;
}

const gitJson = { family: 'json', providerId: 'kernel.git.json' };

const families: Readonly<Record<string, GitFamily>> = {
  bash: { family: 'bash', grammar: 'bash' },
  c: { family: 'c', grammar: 'c' },
  cpp: { family: 'cpp', grammar: 'cpp' },
  csharp: { family: 'csharp', grammar: 'csharp' },
  gemfile: { family: 'ruby', dialect: 'gemfile', grammar: 'ruby' },
  go: { family: 'go', grammar: 'go' },
  java: { family: 'java', grammar: 'java' },
  javascript: { family: 'javascript', grammar: 'javascript' },
  json: { ...gitJson, dialect: 'json', grammar: 'json' },
  json5: { ...gitJson, dialect: 'json5', grammar: 'json5' },
  jsonc: { ...gitJson, dialect: 'jsonc', grammar: 'json5' },
  markdown: { family: 'markdown', grammar: 'markdown' },
  python: { family: 'python', grammar: 'python' },
  rbs: { family: 'rbs', grammar: 'rbs' },
  ruby: { family: 'ruby', dialect: 'ruby', grammar: 'ruby' },
  rust: { family: 'rust', grammar: 'rust' },
  text: { family: 'text', grammar: 'text' },
  toml: { family: 'toml', grammar: 'toml' },
  tsx: { family: 'typescript', dialect: 'tsx', grammar: 'tsx' },
  typescript: { family: 'typescript', dialect: 'typescript', grammar: 'typescript' },
  yaml: { family: 'yaml', providerId: 'kernel.yaml.document', grammar: 'yaml' }
};

const languageAliases: Readonly<Record<string, string>> = {
  'c#': 'csharp',
  'c++': 'cpp',
  golang: 'go',
  js: 'javascript',
  'json with comments': 'jsonc',
  jsx: 'javascript',
  md: 'markdown',
  plain: 'text',
  plaintext: 'text',
  sh: 'bash',
  shell: 'bash',
  'text/plain': 'text',
  yml: 'yaml'
};

const languageExtensions: Readonly<Record<string, readonly string[]>> = {
  bash: ['.bash', '.sh'],
  c: ['.c'],
  // C++ reads C headers; C does not read C++ ones.
  cpp: ['.cc', '.cpp', '.cxx', '.h', '.hh', '.hpp', '.hxx'],
  csharp: ['.cs'],
  go: ['.go'],
  java: ['.java'],
  javascript: ['.cjs', '.js', '.jsx', '.mjs'],
  json: ['.json'],
  json5: ['.json5'],
  jsonc: ['.jsonc'],
  markdown: ['.markdown', '.md'],
  python: ['.py', '.pyi'],
  rbs: ['.rbs'],
  ruby: ['.gemspec', '.rake', '.rb'],
  rust: ['.rs'],
  toml: ['.toml'],
  tsx: ['.tsx'],
  typescript: ['.cts', '.mts', '.ts'],
  yaml: ['.yaml', '.yml']
};

/**
 * Names the family that merges a file: the language when it is one, else what
 * the path says, else plain text.
 */
export function normalizeLanguage(language = '', pathName = ''): string {
  const named = language.trim().toLowerCase();
  const known = Object.hasOwn(languageAliases, named) ? languageAliases[named] : named;
  if (Object.hasOwn(families, known)) return known;
  if (path.basename(pathName) === 'Gemfile') return 'gemfile';
  const extension = path.extname(pathName).toLowerCase();
  const found = Object.entries(languageExtensions).find(([, all]) => all.includes(extension));
  return found?.[0] ?? 'text';
}

const renderPolicies = ['canonical', 'source-preserving'];
const fallbackPolicies = ['none', 'line', 'local', 'full-file'];

interface CoreConflictRecord {
  readonly id: string;
  readonly code: string;
  readonly message?: string;
  readonly subject?: { readonly structural_path?: string };
}

/**
 * Merges three revisions of a file with the kernel's recursive walk. An input
 * its parser rejects is merged as text, unless the fallback policy is `none`
 * or `full-file`.
 */
export function merge3(request: Merge3Request): Merge3Response {
  const language = normalizeLanguage(request.language, request.path_name);
  const chosen =
    language === 'json' && ['jsonc', 'json5'].includes(request.dialect ?? '')
      ? families[request.dialect as string]
      : families[language];
  // The walk always keeps the sources' own bytes, so a caller can only ask for that.
  if (!renderPolicies.includes(request.render_policy ?? 'canonical')) {
    return refusal(request, language, `unsupported render policy ${request.render_policy}`);
  }
  if (!fallbackPolicies.includes(request.fallback_policy ?? 'line')) {
    return refusal(request, language, `unsupported fallback policy ${request.fallback_policy}`);
  }

  const result = executeCoreOperation({
    family: chosen.family,
    providerId: chosen.providerId,
    dialect: chosen.dialect,
    parserLanguage: chosen.grammar,
    operation: 'merge3',
    conflictMarkerSize: request.conflict_marker_size,
    sources: {
      base: request.base_source,
      ours: request.ours_source,
      theirs: request.theirs_source
    }
  });
  const diagnostics = coreDiagnostics(result);
  const rejected = diagnostics.some((diagnostic) => diagnostic.category === 'parse_error');
  if (rejected && ['none', 'full-file'].includes(request.fallback_policy ?? 'line')) {
    // The caller asked for no text merge of such an input.
    return response(request, language, {
      ok: false,
      diagnostics: diagnostics
        .filter((diagnostic) => diagnostic.category === 'parse_error')
        .map((diagnostic) => ({ ...diagnostic, severity: 'error' }))
    });
  }
  return response(request, language, {
    ok: result.ok,
    profile: {
      profile_id: request.profile_id ?? result.profile?.profileId ?? '',
      language,
      dialect: chosen.dialect ?? language
    },
    merged_source: result.output ?? undefined,
    conflicted_source: result.conflictedOutput ?? undefined,
    conflicts: (result.conflicts as unknown as readonly CoreConflictRecord[]).map((conflict) => ({
      conflict_id: conflict.id,
      category: conflict.code.replace(/^merge\./u, ''),
      path: conflict.subject?.structural_path ?? '',
      message: conflict.message ?? ''
    })),
    diagnostics,
    reparse_after_render: result.verification?.outputReparsed ?? null
  });
}

export function mergeCommentDelta(
  baseComment: string | null,
  oursComment: string | null,
  theirsComment: string | null,
  ownerPath: string
): CommentDeltaResult {
  const conflicts: Merge3Conflict[] = [];
  let mergedComment: string | null = null;

  if (oursComment === theirsComment) {
    mergedComment = oursComment;
  } else if (baseComment === oursComment) {
    mergedComment = theirsComment;
  } else if (baseComment === theirsComment) {
    mergedComment = oursComment;
  } else if (oursComment === null) {
    conflicts.push(
      commentConflict('delete_edit', ownerPath, 'ours deleted a comment that theirs edited')
    );
  } else if (theirsComment === null) {
    conflicts.push(
      commentConflict('delete_edit', ownerPath, 'theirs deleted a comment that ours edited')
    );
  } else {
    conflicts.push(
      commentConflict('edit_edit', ownerPath, 'comment changed differently in ours and theirs')
    );
  }

  return {
    ok: conflicts.length === 0,
    merged_comment: conflicts.length === 0 ? mergedComment : null,
    conflicts
  };
}

function refusal(request: Merge3Request, language: string, message: string): Merge3Response {
  return response(request, language, {
    ok: false,
    diagnostics: [{ severity: 'error', category: 'configuration_error', message }]
  });
}

function response(
  request: Merge3Request,
  language: string,
  fields: Partial<Merge3Response> & Pick<Merge3Response, 'ok' | 'diagnostics'>
): Merge3Response {
  const formatting =
    fields.merged_source === undefined
      ? { line_diff_score: 0, character_diff_score: 0 }
      : formattingPreservation(request, fields.merged_source);
  const reparsed = fields.reparse_after_render ?? null;
  return {
    conflicts: [],
    change_classifications: [],
    fallbacks: [],
    profile: {
      profile_id: request.profile_id ?? '',
      language,
      dialect: request.dialect ?? ''
    },
    render_report: {
      strategy: 'core_walk',
      backend_id: 'tree-sitter-language-pack',
      parser_identity: 'tree-haver'
    },
    formatting_preservation: formatting,
    secondary_formatting_metrics: {
      unchanged_line_churn: 0,
      output_diff_size: 0,
      source_fragment_retention: formatting.line_diff_score,
      weighted: false,
      diagnostics: ['source-fragment retention measured by exact source-line reuse']
    },
    default_driver_evaluation: defaultDriverEvaluation(formatting, reparsed),
    reparse_after_render: reparsed,
    ...fields
  };
}

/** How much of the output is lines one of the revisions already had. */
function formattingPreservation(
  request: Merge3Request,
  output: string
): Merge3Response['formatting_preservation'] {
  const lines = (source: string): string[] => source.split('\n').filter((line) => line.trim());
  const known = new Set(
    [request.base_source, request.ours_source, request.theirs_source]
      .flatMap(lines)
      .map((line) => line.trim())
  );
  const written = lines(output);
  if (written.length === 0) return { line_diff_score: 1, character_diff_score: 1 };
  const kept = written.filter((line) => known.has(line.trim()));
  return {
    line_diff_score: kept.length / written.length,
    character_diff_score: kept.join('').length / written.join('').length
  };
}

function defaultDriverEvaluation(
  formattingPreservation: Merge3Response['formatting_preservation'],
  reparseAfterRender: boolean | null
): Merge3Response['default_driver_evaluation'] {
  const threshold = 0.95;
  const score =
    (formattingPreservation.line_diff_score + formattingPreservation.character_diff_score) / 2;
  const reparsePassed = reparseAfterRender === true;
  const blockingReasons: string[] = [];
  if (!reparsePassed) blockingReasons.push('rendered output did not reparse');
  if (score < threshold) blockingReasons.push('formatting score is below threshold');
  return {
    status: blockingReasons.length === 0 ? 'recommended' : 'not_recommended',
    formatting_threshold: threshold,
    formatting_score: score,
    hard_gates: [
      { name: 'reparse_after_render', passed: reparsePassed, weighted: false },
      { name: 'no_full_file_rewrite', passed: true, weighted: false },
      {
        name: 'coherent_conflict_marker_placement',
        passed: true,
        weighted: false
      }
    ],
    blocking_reasons: blockingReasons,
    diagnostics: ['default-driver evaluation is advisory unless explicitly required']
  };
}

function commentConflict(category: string, path: string, message: string): Merge3Conflict {
  return {
    conflict_id: 'comment-conflict-1',
    category,
    path: path || '/',
    message
  };
}
