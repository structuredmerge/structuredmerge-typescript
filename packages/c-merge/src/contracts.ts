import { mergeCoreTemplate } from '@structuredmerge/ast-merge';
import type {
  ConformanceFeatureProfileView,
  ConformanceFamilyPlanContext,
  FamilyFeatureProfile,
  MergeResult,
  ParseResult,
  PolicyReference
} from '@structuredmerge/ast-merge';
import {
  KREUZBERG_LANGUAGE_PACK_BACKEND,
  parseWithLanguagePack,
  processWithLanguagePack,
  structuredImportSourceDiagnostics,
  type BackendReference,
  type ParserRequest,
  type ProcessRequest
} from '@structuredmerge/tree-haver';

export type CDialect = 'c';
export type CBackend = 'kreuzberg-language-pack';
export type COwnerKind = 'import' | 'declaration';

interface ModuleImport {
  readonly path: string;
  readonly matchKey: string;
}

interface ModuleDeclaration {
  readonly path: string;
  readonly matchKey: string;
}

export interface COwner {
  readonly path: string;
  readonly ownerKind: COwnerKind;
  readonly matchKey?: string;
}

export interface COwnerMatch {
  readonly templatePath: string;
  readonly destinationPath: string;
}

export interface COwnerMatchResult {
  readonly matched: readonly COwnerMatch[];
  readonly unmatchedTemplate: readonly string[];
  readonly unmatchedDestination: readonly string[];
}

export interface CAnalysis {
  readonly kind: 'c';
  readonly dialect: CDialect;
  readonly source: string;
  readonly owners: readonly COwner[];
  readonly imports: readonly ModuleImport[];
  readonly declarations: readonly ModuleDeclaration[];
}

export interface CFeatureProfile extends FamilyFeatureProfile {
  readonly family: 'c';
  readonly supportedDialects: readonly CDialect[];
  readonly supportedPolicies: readonly PolicyReference[];
}

export interface CBackendFeatureProfile extends ConformanceFeatureProfileView {
  readonly backend: CBackend;
  readonly backendRef: BackendReference;
  readonly supportsDialects: true;
}

const destinationPreferredArrayPolicy: PolicyReference = {
  surface: 'array',
  name: 'destination_preferred_array'
};

function cParseRequest(source: string): ParserRequest {
  return { source, language: 'c', dialect: 'c' };
}

function cProcessRequest(source: string): ProcessRequest {
  return { source, language: 'c' };
}

function unsupportedCBackendFeature(message: string): ParseResult<CAnalysis> {
  return {
    ok: false,
    diagnostics: [{ severity: 'error', category: 'unsupported_feature', message }]
  };
}

function hasIncludeDirective(source: string): boolean {
  return source.split('\n').some((line) => line.trimStart().startsWith('#include'));
}

function analyzeCModule(source: string): ParseResult<CAnalysis> {
  return analyzeCModuleWithBackend(source, 'kreuzberg-language-pack');
}

function analyzeCModuleWithBackend(source: string, backend: CBackend): ParseResult<CAnalysis> {
  if (backend !== 'kreuzberg-language-pack') {
    return {
      ok: false,
      diagnostics: [
        {
          severity: 'error',
          category: 'unsupported_feature',
          message: `Unsupported C backend ${backend}.`
        }
      ]
    };
  }

  const parsed = parseWithLanguagePack(cParseRequest(source));
  if (!parsed.ok) {
    return { ok: false, diagnostics: parsed.diagnostics };
  }

  const processed = processWithLanguagePack(cProcessRequest(source));
  if (!processed.ok || !processed.analysis) {
    return { ok: false, diagnostics: processed.diagnostics };
  }
  const importDiagnostics = structuredImportSourceDiagnostics('c', processed.analysis.imports);
  if (importDiagnostics.length > 0) {
    return { ok: false, diagnostics: importDiagnostics };
  }
  if (processed.analysis.imports.length === 0 && hasIncludeDirective(source)) {
    return unsupportedCBackendFeature(
      'tree-sitter-language-pack did not provide structured import records for c; report this as a backend import-record bug.'
    );
  }
  if (processed.analysis.structure.some((item) => item.kind === 'function' && !item.name)) {
    return unsupportedCBackendFeature(
      'tree-sitter-language-pack did not provide structured function names for c; report this as a backend structure-record bug.'
    );
  }

  const imports = processed.analysis.imports.map((item, index) => ({
    path: `/imports/${index}`,
    matchKey: item.source
  }));
  const declarations = processed.analysis.structure
    .filter((item) => item.kind === 'function' && item.name)
    .map((item) => ({
      path: `/declarations/${item.name}`,
      matchKey: item.name!
    }))
    .sort((left, right) => (left.path < right.path ? -1 : left.path > right.path ? 1 : 0));

  return {
    ok: true,
    diagnostics: [],
    analysis: {
      kind: 'c',
      dialect: 'c',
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

export function cFeatureProfile(): CFeatureProfile {
  return {
    family: 'c',
    supportedDialects: ['c'],
    supportedPolicies: [destinationPreferredArrayPolicy]
  };
}

export function cBackendFeatureProfile(
  backend: CBackend = 'kreuzberg-language-pack'
): CBackendFeatureProfile {
  return {
    backend,
    backendRef: KREUZBERG_LANGUAGE_PACK_BACKEND,
    supportsDialects: true,
    supportedPolicies: [destinationPreferredArrayPolicy]
  };
}

export function cPlanContext(
  backend: CBackend = 'kreuzberg-language-pack'
): ConformanceFamilyPlanContext {
  const featureProfile = cBackendFeatureProfile(backend);
  return {
    familyProfile: cFeatureProfile(),
    featureProfile: {
      backend: featureProfile.backend,
      supportsDialects: featureProfile.supportsDialects,
      supportedPolicies: featureProfile.supportedPolicies
    }
  };
}

export function cBackends(): readonly CBackend[] {
  return ['kreuzberg-language-pack'];
}

export function parseC(source: string, dialect: CDialect): ParseResult<CAnalysis> {
  void dialect;
  return analyzeCModule(source);
}

export function parseCWithBackend(
  source: string,
  dialect: CDialect,
  backend: CBackend
): ParseResult<CAnalysis> {
  void dialect;
  return analyzeCModuleWithBackend(source, backend);
}

export function matchCOwners(template: CAnalysis, destination: CAnalysis): COwnerMatchResult {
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

export function mergeC(
  templateSource: string,
  destinationSource: string,
  dialect: CDialect
): MergeResult<string> {
  return mergeCoreTemplate(
    {
      family: 'c',
      dialect,
      parserLanguage: 'c',
      sources: { incoming: templateSource, current: destinationSource }
    },
    destinationPreferredArrayPolicy
  );
}
