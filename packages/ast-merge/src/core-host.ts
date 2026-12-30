// Thin host over the generated @structuredmerge/core napi binding. Families
// send typed operation requests to the Rust kernel and project its results into
// their existing public shapes. No merge logic lives here.
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import type * as CoreModule from '@structuredmerge/core';
import type {
  OperationPolicy,
  OperationResult,
  OperationSource,
  ParseLimits,
  ParserProviderDescriptor
} from '@structuredmerge/core';
import type {
  Diagnostic,
  DiagnosticCategory,
  DiagnosticSeverity,
  MergeResult,
  PolicyReference
} from './contracts';

type CoreBinding = typeof CoreModule;

export type CoreOperation = 'analyze' | 'diff2' | 'merge2' | 'merge3';
export type CoreParserBackend = 'tslp' | 'rust_syn' | 'typescript_oxc';
export type MergePreference = 'destination' | 'template';

export interface DirectionalMergeOptions {
  readonly preference?: MergePreference;
  readonly addTemplateOnlyNodes?: boolean;
}

export interface CoreOperationRequest {
  readonly family: string;
  readonly dialect?: string;
  readonly operation: CoreOperation;
  /** Role name (source, incoming/current, base/ours/theirs) to UTF-8 text. */
  readonly sources: Readonly<Record<string, string>>;
  /** Language passed to tree-sitter-language-pack when backend is tslp. */
  readonly parserLanguage?: string;
  readonly backend?: CoreParserBackend;
  /** The kernel provider, when it is not the family's own `kernel.<family>`. */
  readonly providerId?: string;
  /** Which side supplies a differing matched leaf in a merge2; defaults to destination. */
  readonly preference?: MergePreference;
  /** Whether a merge2 adds template-only nodes; defaults to true. */
  readonly addTemplateOnlyNodes?: boolean;
  /** How long a merge3's conflict markers are; the kernel's default is 7. */
  readonly conflictMarkerSize?: number;
}

export interface CoreFamilyProfile {
  readonly providerId: string;
  readonly profileId: string;
  readonly family: string;
  readonly dialects: readonly string[];
  readonly operations: readonly CoreOperation[];
}

const require = createRequire(import.meta.url);
let binding: CoreBinding | undefined;

export function coreBinding(): CoreBinding {
  binding ??= require('@structuredmerge/core') as CoreBinding;
  return binding;
}

export const coreParseLimits: ParseLimits = {
  maxBatchItems: 3,
  maxInputBytes: 64 * 1024 * 1024,
  maxNodes: 1_000_000,
  maxDiagnostics: 1000
};

const operationNames: Record<string, CoreOperation> = {
  analyze: 'analyze',
  diff_2: 'diff2',
  merge_2: 'merge2',
  merge_3: 'merge3'
};

/** A family's kernel profile (`kernel.<family>` unless named), from its catalog. */
export function coreFamilyProfile(
  family: string,
  providerId = `kernel.${family}`
): CoreFamilyProfile | undefined {
  const profile = coreBinding()
    .operationProfileCatalog()
    .profiles.find((entry) => entry.providerId === providerId);
  if (!profile) {
    return undefined;
  }
  return {
    providerId: profile.providerId,
    profileId: profile.id,
    family: profile.family,
    dialects: profile.explicitDialects,
    operations: profile.operations.map((name) => operationNames[name] ?? (name as CoreOperation))
  };
}

// Parser ids are process-global in the kernel registry; register each once.
const parsers = new Map<string, ParserProviderDescriptor>();

function parserId(backend: CoreParserBackend, language: string): string {
  const key = `${backend}:${language}`;
  let parser = parsers.get(key);
  if (!parser) {
    const core = coreBinding();
    const id = `typescript.${backend}.${language}`;
    parser =
      backend === 'rust_syn'
        ? core.registerRustSynParser(id)
        : backend === 'typescript_oxc'
          ? core.registerTypescriptOxcParser(id)
          : core.registerLanguagePackParser(id, language);
    parsers.set(key, parser);
  }
  return parser.id;
}

function source(role: string, content: string): OperationSource {
  return {
    sourceId: role,
    role: role as OperationSource['role'],
    content,
    encoding: 'utf-8' as OperationSource['encoding'],
    byteLength: Buffer.byteLength(content, 'utf8'),
    sha256: createHash('sha256').update(content, 'utf8').digest('hex'),
    extra: {}
  };
}

function policy({
  operation,
  preference,
  addTemplateOnlyNodes,
  conflictMarkerSize
}: CoreOperationRequest): OperationPolicy {
  switch (operation) {
    case 'analyze':
      return { operation, policy: {} };
    case 'diff2':
      return {
        operation,
        policy: { comparison_profile: 'exact-source-owners', equivalence: ['exact-source'] }
      };
    case 'merge2':
      return {
        operation,
        policy: {
          directional_merge: 'template-into-current',
          render_policy: 'source-preserving',
          ...(preference === undefined ? {} : { preference }),
          ...(addTemplateOnlyNodes === undefined
            ? {}
            : { add_template_only_nodes: addTemplateOnlyNodes })
        }
      };
    case 'merge3':
      return {
        operation,
        policy: {
          render_policy: 'source-preserving',
          ...(conflictMarkerSize === undefined ? {} : { conflict_marker_size: conflictMarkerSize })
        }
      };
  }
}

export function executeCoreOperation(request: CoreOperationRequest): OperationResult {
  const profile = coreFamilyProfile(request.family, request.providerId);
  if (!profile) {
    throw new Error(`structuredmerge-core has no kernel profile for ${request.family}`);
  }
  const backend = request.backend ?? 'tslp';
  const sources = Object.fromEntries(
    Object.entries(request.sources).map(([role, text]) => [role, source(role, text)])
  );
  return coreBinding().executeOperation(
    {
      schema: 'structuredmerge.operation-request/v1',
      requestId: `typescript-${request.family}-${request.operation}`,
      operation: policy(request),
      providerSelection: {
        providerId: profile.providerId,
        family: request.family,
        dialect: request.dialect,
        profileId: profile.profileId,
        requiredCapabilities: [request.operation],
        extra: {}
      },
      parserSelection: {
        backend: parserId(backend, request.parserLanguage ?? request.family),
        preference: [],
        requiredCapabilities: [],
        extra: {}
      },
      sources,
      extensions: [],
      metadata: {},
      extra: {}
    },
    coreParseLimits
  );
}

interface CoreDiagnosticRecord {
  readonly severity?: string;
  readonly category?: string;
  readonly message?: string;
  readonly source_refs?: ReadonlyArray<{ readonly role?: string }>;
}

/**
 * Projects kernel diagnostics into the portable vocabulary. A parse failure in
 * the directional "current" role is the destination's parse error; in a merge3
 * the message names the revision.
 */
export function coreDiagnostics(result: OperationResult): Diagnostic[] {
  return result.diagnostics.map((entry) => {
    const record =
      (entry as { canonical?: CoreDiagnosticRecord }).canonical ??
      (entry as { migration?: CoreDiagnosticRecord }).migration ??
      (entry as CoreDiagnosticRecord);
    let category = (record.category ?? 'unsupported_feature') as DiagnosticCategory;
    let message = record.message ?? '';
    if (category === 'parse_error') {
      const [ref] = record.source_refs ?? [];
      if (ref?.role === 'current') category = 'destination_parse_error';
      if (['base', 'ours', 'theirs'].includes(ref?.role ?? '')) {
        message = `${ref.role} parse error: ${message}`;
      }
    }
    return {
      severity: (record.severity ?? 'error') as DiagnosticSeverity,
      category,
      message
    };
  });
}

export interface CoreOwnerRecord {
  readonly id: string;
  readonly match_keys?: readonly string[];
  readonly span?: unknown;
}

/** Owner records from a kernel analysis, in source order. */
export function coreAnalysisOwners(result: OperationResult): CoreOwnerRecord[] {
  const extra = (result.analysis as { extra?: Record<string, unknown> } | undefined)?.extra;
  return (extra?.owners as CoreOwnerRecord[] | undefined) ?? [];
}

/**
 * Kernel merge diagnostics do not always name the rejected input. When a merge
 * fails, analyze each input with the same kernel profile: the first one the
 * kernel rejects is reported as a parse error for that side.
 */
export function coreMergeFailureDiagnostics(
  request: CoreOperationRequest,
  result: OperationResult
): Diagnostic[] {
  const diagnostics = coreDiagnostics(result);
  if (diagnostics.some((diagnostic) => diagnostic.category.endsWith('parse_error'))) {
    return diagnostics;
  }
  for (const [role, text] of Object.entries(request.sources)) {
    const analysis = executeCoreOperation({
      ...request,
      operation: 'analyze',
      sources: { source: text }
    });
    if (!analysis.ok) {
      const [first] = coreDiagnostics(analysis);
      return [
        {
          severity: 'error',
          category: role === 'current' ? 'destination_parse_error' : 'parse_error',
          message: first?.message ?? 'The kernel rejected this input.'
        }
      ];
    }
  }
  return diagnostics;
}

/** Merges the original source buffers with the shared directional walk. */
export function mergeCoreTemplate(
  request: Omit<CoreOperationRequest, 'operation'>,
  ...policies: readonly PolicyReference[]
): MergeResult<string> {
  const operation: CoreOperationRequest = { ...request, operation: 'merge2' };
  const result = executeCoreOperation(operation);
  if (!result.ok || result.output === undefined) {
    return { ok: false, diagnostics: coreMergeFailureDiagnostics(operation, result), policies: [] };
  }
  return {
    ok: true,
    output: result.output,
    diagnostics: coreDiagnostics(result),
    policies
  };
}
