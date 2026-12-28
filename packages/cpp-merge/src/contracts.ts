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

export type CppDialect = 'cpp';
export type CppBackend = 'kreuzberg-language-pack';
export type CppOwnerKind = 'import' | 'declaration';

interface ModuleImport {
  readonly path: string;
  readonly matchKey: string;
}

interface ModuleDeclaration {
  readonly path: string;
  readonly matchKey: string;
}

export interface CppOwner {
  readonly path: string;
  readonly ownerKind: CppOwnerKind;
  readonly matchKey?: string;
}

export interface CppOwnerMatch {
  readonly templatePath: string;
  readonly destinationPath: string;
}

export interface CppOwnerMatchResult {
  readonly matched: readonly CppOwnerMatch[];
  readonly unmatchedTemplate: readonly string[];
  readonly unmatchedDestination: readonly string[];
}

export interface CppAnalysis {
  readonly kind: 'cpp';
  readonly dialect: CppDialect;
  readonly source: string;
  readonly owners: readonly CppOwner[];
  readonly imports: readonly ModuleImport[];
  readonly declarations: readonly ModuleDeclaration[];
}

export interface CppFeatureProfile extends FamilyFeatureProfile {
  readonly family: 'cpp';
  readonly supportedDialects: readonly CppDialect[];
  readonly supportedPolicies: readonly PolicyReference[];
}

export interface CppBackendFeatureProfile extends ConformanceFeatureProfileView {
  readonly backend: CppBackend;
  readonly backendRef: BackendReference;
  readonly supportsDialects: true;
}

const destinationPreferredArrayPolicy: PolicyReference = {
  surface: 'array',
  name: 'destination_preferred_array'
};

function cppParseRequest(source: string): ParserRequest {
  return { source, language: 'cpp', dialect: 'cpp' };
}

function cppProcessRequest(source: string): ProcessRequest {
  return { source, language: 'cpp' };
}

function unsupportedCppBackendFeature(message: string): ParseResult<CppAnalysis> {
  return {
    ok: false,
    diagnostics: [{ severity: 'error', category: 'unsupported_feature', message }]
  };
}

function hasIncludeDirective(source: string): boolean {
  return source.split('\n').some((line) => line.trimStart().startsWith('#include'));
}

function analyzeCppModule(source: string): ParseResult<CppAnalysis> {
  return analyzeCppModuleWithBackend(source, 'kreuzberg-language-pack');
}

function analyzeCppModuleWithBackend(
  source: string,
  backend: CppBackend
): ParseResult<CppAnalysis> {
  if (backend !== 'kreuzberg-language-pack') {
    return {
      ok: false,
      diagnostics: [
        {
          severity: 'error',
          category: 'unsupported_feature',
          message: `Unsupported Cpp backend ${backend}.`
        }
      ]
    };
  }

  const parsed = parseWithLanguagePack(cppParseRequest(source));
  if (!parsed.ok) {
    return { ok: false, diagnostics: parsed.diagnostics };
  }

  const processed = processWithLanguagePack(cppProcessRequest(source));
  if (!processed.ok || !processed.analysis) {
    return { ok: false, diagnostics: processed.diagnostics };
  }
  const importDiagnostics = structuredImportSourceDiagnostics('cpp', processed.analysis.imports);
  if (importDiagnostics.length > 0) {
    return { ok: false, diagnostics: importDiagnostics };
  }
  if (processed.analysis.imports.length === 0 && hasIncludeDirective(source)) {
    return unsupportedCppBackendFeature(
      'tree-sitter-language-pack did not provide structured import records for cpp; report this as a backend import-record bug.'
    );
  }
  if (processed.analysis.structure.some((item) => item.kind === 'function' && !item.name)) {
    return unsupportedCppBackendFeature(
      'tree-sitter-language-pack did not provide structured function names for cpp; report this as a backend structure-record bug.'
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
      kind: 'cpp',
      dialect: 'cpp',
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

export function cppFeatureProfile(): CppFeatureProfile {
  return {
    family: 'cpp',
    supportedDialects: ['cpp'],
    supportedPolicies: [destinationPreferredArrayPolicy]
  };
}

export function cppBackendFeatureProfile(
  backend: CppBackend = 'kreuzberg-language-pack'
): CppBackendFeatureProfile {
  return {
    backend,
    backendRef: KREUZBERG_LANGUAGE_PACK_BACKEND,
    supportsDialects: true,
    supportedPolicies: [destinationPreferredArrayPolicy]
  };
}

export function cppPlanContext(
  backend: CppBackend = 'kreuzberg-language-pack'
): ConformanceFamilyPlanContext {
  const featureProfile = cppBackendFeatureProfile(backend);
  return {
    familyProfile: cppFeatureProfile(),
    featureProfile: {
      backend: featureProfile.backend,
      supportsDialects: featureProfile.supportsDialects,
      supportedPolicies: featureProfile.supportedPolicies
    }
  };
}

export function cppBackends(): readonly CppBackend[] {
  return ['kreuzberg-language-pack'];
}

export function parseCpp(source: string, dialect: CppDialect): ParseResult<CppAnalysis> {
  void dialect;
  return analyzeCppModule(source);
}

export function parseCppWithBackend(
  source: string,
  dialect: CppDialect,
  backend: CppBackend
): ParseResult<CppAnalysis> {
  void dialect;
  return analyzeCppModuleWithBackend(source, backend);
}

export function matchCppOwners(
  template: CppAnalysis,
  destination: CppAnalysis
): CppOwnerMatchResult {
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

export function mergeCpp(
  templateSource: string,
  destinationSource: string,
  dialect: CppDialect
): MergeResult<string> {
  return mergeCoreTemplate(
    {
      family: 'cpp',
      dialect,
      parserLanguage: 'cpp',
      sources: { incoming: templateSource, current: destinationSource }
    },
    destinationPreferredArrayPolicy
  );
}
