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

export type JavaDialect = 'java';
export type JavaBackend = 'kreuzberg-language-pack';
export type JavaOwnerKind = 'import' | 'declaration';

interface ModuleImport {
  readonly path: string;
  readonly matchKey: string;
}

interface ModuleDeclaration {
  readonly path: string;
  readonly matchKey: string;
}

export interface JavaOwner {
  readonly path: string;
  readonly ownerKind: JavaOwnerKind;
  readonly matchKey?: string;
}

export interface JavaOwnerMatch {
  readonly templatePath: string;
  readonly destinationPath: string;
}

export interface JavaOwnerMatchResult {
  readonly matched: readonly JavaOwnerMatch[];
  readonly unmatchedTemplate: readonly string[];
  readonly unmatchedDestination: readonly string[];
}

export interface JavaAnalysis {
  readonly kind: 'java';
  readonly dialect: JavaDialect;
  readonly source: string;
  readonly owners: readonly JavaOwner[];
  readonly imports: readonly ModuleImport[];
  readonly declarations: readonly ModuleDeclaration[];
}

export interface JavaFeatureProfile extends FamilyFeatureProfile {
  readonly family: 'java';
  readonly supportedDialects: readonly JavaDialect[];
  readonly supportedPolicies: readonly PolicyReference[];
}

export interface JavaBackendFeatureProfile extends ConformanceFeatureProfileView {
  readonly backend: JavaBackend;
  readonly backendRef: BackendReference;
  readonly supportsDialects: true;
}

const destinationPreferredArrayPolicy: PolicyReference = {
  surface: 'array',
  name: 'destination_preferred_array'
};

function javaParseRequest(source: string): ParserRequest {
  return { source, language: 'java', dialect: 'java' };
}

function javaProcessRequest(source: string): ProcessRequest {
  return { source, language: 'java' };
}

function analyzeJavaModule(source: string): ParseResult<JavaAnalysis> {
  return analyzeJavaModuleWithBackend(source, 'kreuzberg-language-pack');
}

function analyzeJavaModuleWithBackend(
  source: string,
  backend: JavaBackend
): ParseResult<JavaAnalysis> {
  if (backend !== 'kreuzberg-language-pack') {
    return {
      ok: false,
      diagnostics: [
        {
          severity: 'error',
          category: 'unsupported_feature',
          message: `Unsupported Java backend ${backend}.`
        }
      ]
    };
  }

  const parsed = parseWithLanguagePack(javaParseRequest(source));
  if (!parsed.ok) {
    return { ok: false, diagnostics: parsed.diagnostics };
  }

  const processed = processWithLanguagePack(javaProcessRequest(source));
  if (!processed.ok || !processed.analysis) {
    return { ok: false, diagnostics: processed.diagnostics };
  }
  const importDiagnostics = structuredImportSourceDiagnostics('java', processed.analysis.imports);
  if (importDiagnostics.length > 0) {
    return { ok: false, diagnostics: importDiagnostics };
  }

  const imports = processed.analysis.imports.map((item, index) => ({
    path: `/imports/${index}`,
    matchKey: item.source
  }));

  const declarations = processed.analysis.structure
    .filter((item) => item.name)
    .map((item) => ({
      path: `/declarations/${item.name!}`,
      matchKey: item.name!
    }))
    .sort((left, right) => (left.path < right.path ? -1 : left.path > right.path ? 1 : 0));

  return {
    ok: true,
    diagnostics: [],
    analysis: {
      kind: 'java',
      dialect: 'java',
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

export function javaFeatureProfile(): JavaFeatureProfile {
  return {
    family: 'java',
    supportedDialects: ['java'],
    supportedPolicies: [destinationPreferredArrayPolicy]
  };
}

export function javaBackendFeatureProfile(
  backend: JavaBackend = 'kreuzberg-language-pack'
): JavaBackendFeatureProfile {
  return {
    backend,
    backendRef: KREUZBERG_LANGUAGE_PACK_BACKEND,
    supportsDialects: true,
    supportedPolicies: [destinationPreferredArrayPolicy]
  };
}

export function javaPlanContext(
  backend: JavaBackend = 'kreuzberg-language-pack'
): ConformanceFamilyPlanContext {
  const featureProfile = javaBackendFeatureProfile(backend);
  return {
    familyProfile: javaFeatureProfile(),
    featureProfile: {
      backend: featureProfile.backend,
      supportsDialects: featureProfile.supportsDialects,
      supportedPolicies: featureProfile.supportedPolicies
    }
  };
}

export function javaBackends(): readonly JavaBackend[] {
  return ['kreuzberg-language-pack'];
}

export function parseJava(source: string, dialect: JavaDialect): ParseResult<JavaAnalysis> {
  void dialect;
  return analyzeJavaModule(source);
}

export function parseJavaWithBackend(
  source: string,
  dialect: JavaDialect,
  backend: JavaBackend
): ParseResult<JavaAnalysis> {
  void dialect;
  return analyzeJavaModuleWithBackend(source, backend);
}

export function matchJavaOwners(
  template: JavaAnalysis,
  destination: JavaAnalysis
): JavaOwnerMatchResult {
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

export function mergeJava(
  templateSource: string,
  destinationSource: string,
  dialect: JavaDialect
): MergeResult<string> {
  return mergeCoreTemplate(
    {
      family: 'java',
      dialect,
      parserLanguage: 'java',
      sources: { incoming: templateSource, current: destinationSource }
    },
    destinationPreferredArrayPolicy
  );
}
