import {
  coreAnalysisOwners,
  coreDiagnostics,
  executeCoreOperation,
  coreMergeFailureDiagnostics,
  type CoreOperationRequest,
  type ConformanceFeatureProfileView,
  type ConformanceFamilyPlanContext,
  type FamilyFeatureProfile,
  type MergeResult,
  type ParseResult,
  type PolicyReference
} from '@structuredmerge/ast-merge';
import {
  KREUZBERG_LANGUAGE_PACK_BACKEND,
  type BackendReference
} from '@structuredmerge/tree-haver';

export type RustDialect = 'rust';
export type RustBackend = 'kreuzberg-language-pack';
export type RustOwnerKind = 'import' | 'declaration';

interface ModuleImport {
  readonly path: string;
  readonly matchKey: string;
}

interface ModuleDeclaration {
  readonly path: string;
  readonly matchKey: string;
}

export interface RustOwner {
  readonly path: string;
  readonly ownerKind: RustOwnerKind;
  readonly matchKey?: string;
}

export interface RustOwnerMatch {
  readonly templatePath: string;
  readonly destinationPath: string;
}

export interface RustOwnerMatchResult {
  readonly matched: readonly RustOwnerMatch[];
  readonly unmatchedTemplate: readonly string[];
  readonly unmatchedDestination: readonly string[];
}

export interface RustAnalysis {
  readonly kind: 'rust';
  readonly dialect: RustDialect;
  readonly source: string;
  readonly owners: readonly RustOwner[];
  readonly imports: readonly ModuleImport[];
  readonly declarations: readonly ModuleDeclaration[];
}

export interface RustFeatureProfile extends FamilyFeatureProfile {
  readonly family: 'rust';
  readonly supportedDialects: readonly RustDialect[];
  readonly supportedPolicies: readonly PolicyReference[];
}

export interface RustBackendFeatureProfile extends ConformanceFeatureProfileView {
  readonly backend: RustBackend;
  readonly backendRef: BackendReference;
  readonly supportsDialects: true;
}

const destinationPreferredArrayPolicy: PolicyReference = {
  surface: 'array',
  name: 'destination_preferred_array'
};

/**
 * Owners come from the Rust kernel's analysis (tree-sitter-language-pack).
 * Kernel ids are `/use:<path>` for imports and `/<namespace>:<name>` for
 * declarations; imports are exposed by position, as the fixtures address them.
 */
function analyzeRustModule(source: string): ParseResult<RustAnalysis> {
  const result = executeCoreOperation({
    family: 'rust',
    dialect: 'rust',
    operation: 'analyze',
    sources: { source },
    parserLanguage: 'rust'
  });
  if (!result.ok) {
    return { ok: false, diagnostics: coreDiagnostics(result) };
  }

  const imports: ModuleImport[] = [];
  const declarations: ModuleDeclaration[] = [];
  for (const owner of coreAnalysisOwners(result)) {
    if (owner.id.startsWith('/use:')) {
      imports.push({
        path: `/imports/${imports.length}`,
        matchKey: owner.id.slice('/use:'.length)
      });
    } else {
      declarations.push({
        path: owner.id,
        matchKey: owner.id.slice(owner.id.indexOf(':') + 1)
      });
    }
  }
  declarations.sort((left, right) =>
    left.path < right.path ? -1 : left.path > right.path ? 1 : 0
  );

  return {
    ok: true,
    diagnostics: [],
    analysis: {
      kind: 'rust',
      dialect: 'rust',
      source,
      owners: [
        ...imports.map((item) => ({
          path: item.path,
          ownerKind: 'import' as const,
          matchKey: item.matchKey
        })),
        ...declarations.map((item) => ({
          path: item.path,
          ownerKind: 'declaration' as const,
          matchKey: item.matchKey
        }))
      ],
      imports,
      declarations
    },
    policies: []
  };
}

export function rustFeatureProfile(): RustFeatureProfile {
  return {
    family: 'rust',
    supportedDialects: ['rust'],
    supportedPolicies: [destinationPreferredArrayPolicy]
  };
}

export function rustBackendFeatureProfile(
  backend: RustBackend = 'kreuzberg-language-pack'
): RustBackendFeatureProfile {
  return {
    backend,
    backendRef: KREUZBERG_LANGUAGE_PACK_BACKEND,
    supportsDialects: true,
    supportedPolicies: [destinationPreferredArrayPolicy]
  };
}

export function rustPlanContext(
  backend: RustBackend = 'kreuzberg-language-pack'
): ConformanceFamilyPlanContext {
  const featureProfile = rustBackendFeatureProfile(backend);
  return {
    familyProfile: rustFeatureProfile(),
    featureProfile: {
      backend: featureProfile.backend,
      supportsDialects: featureProfile.supportsDialects,
      supportedPolicies: featureProfile.supportedPolicies
    }
  };
}

export function rustBackends(): readonly RustBackend[] {
  return ['kreuzberg-language-pack'];
}

export function parseRust(source: string, dialect: RustDialect): ParseResult<RustAnalysis> {
  void dialect;
  return analyzeRustModule(source);
}

export function matchRustOwners(
  template: RustAnalysis,
  destination: RustAnalysis
): RustOwnerMatchResult {
  const destinationOwners = new Set(destination.owners.map((owner) => owner.path));
  const templateOwners = new Set(template.owners.map((owner) => owner.path));

  return {
    matched: template.owners
      .filter((owner) => destinationOwners.has(owner.path))
      .map((owner) => ({ templatePath: owner.path, destinationPath: owner.path })),
    unmatchedTemplate: template.owners
      .map((owner) => owner.path)
      .filter((path) => !destinationOwners.has(path)),
    unmatchedDestination: destination.owners
      .map((owner) => owner.path)
      .filter((path) => !templateOwners.has(path))
  };
}

export function mergeRust(
  templateSource: string,
  destinationSource: string,
  dialect: RustDialect
): MergeResult<string> {
  const request: CoreOperationRequest = {
    family: 'rust',
    dialect,
    operation: 'merge2',
    parserLanguage: 'rust',
    sources: { incoming: templateSource, current: destinationSource }
  };
  const result = executeCoreOperation(request);
  if (!result.ok || result.output === undefined) {
    return { ok: false, diagnostics: coreMergeFailureDiagnostics(request, result), policies: [] };
  }
  return {
    ok: true,
    output: result.output,
    diagnostics: coreDiagnostics(result),
    policies: [destinationPreferredArrayPolicy]
  };
}
