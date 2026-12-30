import type { AnalysisHandle, ParserAdapter, ParserRequest } from '@structuredmerge/tree-haver';
import {
  coreDiagnostics,
  coreFamilyProfile,
  coreMergeFailureDiagnostics,
  executeCoreOperation,
  type Diagnostic,
  type DirectionalMergeOptions,
  type FamilyFeatureProfile,
  type MergeResult,
  type ParseResult,
  type PolicyReference
} from '@structuredmerge/ast-merge';

export type JsonDialect = 'json' | 'jsonc' | 'json5';
export type JsonRootKind = 'object' | 'array' | 'scalar';
export type JsonOwnerKind = 'member' | 'element';

export interface JsonOwner {
  readonly path: string;
  readonly ownerKind: JsonOwnerKind;
  readonly matchKey?: string;
}

export interface JsonOwnerMatch {
  readonly templatePath: string;
  readonly destinationPath: string;
}

export interface JsonOwnerMatchResult {
  readonly matched: readonly JsonOwnerMatch[];
  readonly unmatchedTemplate: readonly string[];
  readonly unmatchedDestination: readonly string[];
}

export interface JsonAnalysis extends AnalysisHandle {
  readonly kind: 'json';
  readonly dialect: JsonDialect;
  readonly allowsComments: boolean;
  readonly normalizedSource: string;
  readonly rootKind: JsonRootKind;
  readonly owners: readonly JsonOwner[];
}

export interface JsonMerger {
  merge(template: JsonAnalysis, destination: JsonAnalysis): MergeResult<string>;
}

export type JsonParserAdapter = ParserAdapter<JsonAnalysis>;

export interface JsonAnalyzer {
  parse(source: string, dialect: JsonDialect): ParseResult<JsonAnalysis>;
}

export interface JsonStructureAnalyzer {
  analyze(source: string, dialect: JsonDialect): ParseResult<JsonAnalysis>;
}

export interface JsonOwnerMatcher {
  match(template: JsonAnalysis, destination: JsonAnalysis): JsonOwnerMatchResult;
}

export interface JsonMergeResolution {
  readonly output: string;
}

export interface JsonFeatureProfile extends FamilyFeatureProfile {
  readonly family: 'json';
  readonly supportedDialects: readonly JsonDialect[];
  readonly supportedPolicies: readonly PolicyReference[];
}

const destinationPreferredArrayPolicy: PolicyReference = {
  surface: 'array',
  name: 'destination_preferred_array'
};

// Strict JSON uses the json grammar; JSONC and JSON5 use the json5 grammar,
// matching the Ruby typed core provider.
function coreParserLanguage(dialect: JsonDialect): string {
  return dialect === 'json' ? 'json' : 'json5';
}

/** Dialects come from the Rust kernel's JSON profile, which performs the merges. */
export function jsonFeatureProfile(): JsonFeatureProfile {
  return {
    family: 'json',
    supportedDialects: (coreFamilyProfile('json')?.dialects ?? ['json']) as JsonDialect[],
    supportedPolicies: [destinationPreferredArrayPolicy]
  };
}

/**
 * Validates the source with the kernel's tree-sitter-language-pack parser, then
 * reports the portable owner analysis.
 */
export function parseJsonWithLanguagePack(
  source: string,
  dialect: JsonDialect
): ParseResult<JsonAnalysis> {
  const result = executeCoreOperation({
    family: 'json',
    dialect,
    operation: 'analyze',
    sources: { source },
    parserLanguage: coreParserLanguage(dialect)
  });
  if (!result.ok) {
    return {
      ok: false,
      diagnostics: coreDiagnostics(result).map((diagnostic) =>
        diagnostic.category === 'parse_error'
          ? {
              ...diagnostic,
              message: `tree-sitter-language-pack reported syntax errors for ${dialect}.`
            }
          : diagnostic
      )
    };
  }

  return parseJson(source, dialect === 'json5' ? 'jsonc' : dialect);
}

export function jsonParseRequest(source: string, dialect: JsonDialect): ParserRequest {
  return {
    source,
    language: 'json',
    dialect
  };
}

function detectTrailingComma(source: string): boolean {
  let inString = false;
  let inLineComment = false;
  let inBlockComment = false;
  let escaped = false;

  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    const next = source[i + 1];

    if (inLineComment) {
      if (char === '\n') inLineComment = false;
      continue;
    }

    if (inBlockComment) {
      if (char === '*' && next === '/') {
        inBlockComment = false;
        i += 1;
      }
      continue;
    }

    if (inString) {
      if (escaped) {
        escaped = false;
        continue;
      }
      if (char === '\\') {
        escaped = true;
        continue;
      }
      if (char === '"') inString = false;
      continue;
    }

    if (char === '"') {
      inString = true;
      continue;
    }

    if (char === '/' && next === '/') {
      inLineComment = true;
      i += 1;
      continue;
    }

    if (char === '/' && next === '*') {
      inBlockComment = true;
      i += 1;
      continue;
    }

    if (char === ',') {
      let j = i + 1;
      while (j < source.length && /\s/.test(source[j])) j += 1;
      if (source[j] === ']' || source[j] === '}') return true;
    }
  }

  return false;
}

function stripJsonComments(source: string): string {
  let result = '';
  let inString = false;
  let inLineComment = false;
  let inBlockComment = false;
  let escaped = false;

  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    const next = source[i + 1];

    if (inLineComment) {
      if (char === '\n') {
        inLineComment = false;
        result += '\n';
      }
      continue;
    }

    if (inBlockComment) {
      if (char === '*' && next === '/') {
        inBlockComment = false;
        i += 1;
      }
      continue;
    }

    if (inString) {
      result += char;
      if (escaped) {
        escaped = false;
        continue;
      }
      if (char === '\\') {
        escaped = true;
        continue;
      }
      if (char === '"') inString = false;
      continue;
    }

    if (char === '"') {
      inString = true;
      result += char;
      continue;
    }

    if (char === '/' && next === '/') {
      inLineComment = true;
      i += 1;
      continue;
    }

    if (char === '/' && next === '*') {
      inBlockComment = true;
      i += 1;
      continue;
    }

    result += char;
  }

  return result;
}

function parseError(message: string): Diagnostic {
  return {
    severity: 'error',
    category: 'parse_error',
    message
  };
}

function escapePointerSegment(segment: string): string {
  return segment.replace(/~/g, '~0').replace(/\//g, '~1');
}

function analyzeValue(value: unknown, path = ''): { rootKind: JsonRootKind; owners: JsonOwner[] } {
  if (Array.isArray(value)) {
    const owners: JsonOwner[] = [];
    value.forEach((item, index) => {
      const childPath = `${path}/${index}`;
      owners.push({ path: childPath, ownerKind: 'element' });
      owners.push(...analyzeValue(item, childPath).owners);
    });
    return { rootKind: 'array', owners };
  }

  if (value && typeof value === 'object') {
    const owners: JsonOwner[] = [];
    for (const [key, child] of Object.entries(value)) {
      const childPath = `${path}/${escapePointerSegment(key)}`;
      owners.push({ path: childPath, ownerKind: 'member', matchKey: key });
      owners.push(...analyzeValue(child, childPath).owners);
    }
    owners.sort((left, right) => left.path.localeCompare(right.path));
    return { rootKind: 'object', owners };
  }

  return { rootKind: 'scalar', owners: [] };
}

export function parseJson(source: string, dialect: JsonDialect): ParseResult<JsonAnalysis> {
  const diagnostics: Diagnostic[] = [];

  if (detectTrailingComma(source)) {
    diagnostics.push(parseError('Trailing commas are not supported.'));
    return { ok: false, diagnostics, policies: [] };
  }

  const normalizedSource = dialect === 'jsonc' ? stripJsonComments(source) : source;

  if (dialect === 'json' && normalizedSource !== stripJsonComments(source)) {
    diagnostics.push(parseError('Comments are not supported in strict JSON.'));
    return { ok: false, diagnostics, policies: [] };
  }

  try {
    const decoded = JSON.parse(normalizedSource) as unknown;
    const structure = analyzeValue(decoded);

    return {
      ok: true,
      diagnostics,
      policies: [],
      analysis: {
        kind: 'json',
        dialect,
        allowsComments: dialect === 'jsonc',
        normalizedSource,
        rootKind: structure.rootKind,
        owners: structure.owners
      }
    };
  } catch (error) {
    diagnostics.push(parseError(error instanceof Error ? error.message : 'JSON parse failed.'));
    return { ok: false, diagnostics, policies: [] };
  }
}

export function matchJsonOwners(
  template: JsonAnalysis,
  destination: JsonAnalysis
): JsonOwnerMatchResult {
  const destinationPaths = new Set(destination.owners.map((owner) => owner.path));
  const templatePaths = new Set(template.owners.map((owner) => owner.path));

  const matched = template.owners
    .map((owner) => owner.path)
    .filter((path) => destinationPaths.has(path))
    .map((path) => ({ templatePath: path, destinationPath: path }));

  const unmatchedTemplate = template.owners
    .map((owner) => owner.path)
    .filter((path) => !destinationPaths.has(path));

  const unmatchedDestination = destination.owners
    .map((owner) => owner.path)
    .filter((path) => !templatePaths.has(path));

  return {
    matched,
    unmatchedTemplate,
    unmatchedDestination
  };
}

/**
 * Template-into-destination merge performed by the Rust kernel. Destination
 * formatting is kept; template-only members are added in template order.
 */
export function mergeJson(
  templateSource: string,
  destinationSource: string,
  dialect: JsonDialect,
  options?: DirectionalMergeOptions
): MergeResult<string> {
  const request = {
    family: 'json',
    dialect,
    operation: 'merge2',
    sources: { incoming: templateSource, current: destinationSource },
    parserLanguage: coreParserLanguage(dialect),
    ...options
  } as const;
  const result = executeCoreOperation(request);
  if (!result.ok || result.output === undefined) {
    return { ok: false, diagnostics: coreMergeFailureDiagnostics(request, result), policies: [] };
  }
  return {
    ok: true,
    diagnostics: [],
    policies: [destinationPreferredArrayPolicy],
    output: result.output
  };
}
