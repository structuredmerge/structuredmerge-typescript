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

export type JavaScriptDialect = 'javascript';
export type JavaScriptBackend = 'kreuzberg-language-pack';
export type JavaScriptOwnerKind = 'import' | 'declaration';

interface ModuleImport {
  readonly path: string;
  readonly matchKey: string;
}

interface ModuleDeclaration {
  readonly path: string;
  readonly matchKey: string;
}

export interface JavaScriptOwner {
  readonly path: string;
  readonly ownerKind: JavaScriptOwnerKind;
  readonly matchKey?: string;
}

export interface JavaScriptOwnerMatch {
  readonly templatePath: string;
  readonly destinationPath: string;
}

export interface JavaScriptOwnerMatchResult {
  readonly matched: readonly JavaScriptOwnerMatch[];
  readonly unmatchedTemplate: readonly string[];
  readonly unmatchedDestination: readonly string[];
}

export interface JavaScriptAnalysis {
  readonly kind: 'javascript';
  readonly dialect: JavaScriptDialect;
  readonly source: string;
  readonly owners: readonly JavaScriptOwner[];
  readonly imports: readonly ModuleImport[];
  readonly declarations: readonly ModuleDeclaration[];
}

export interface JavaScriptFeatureProfile extends FamilyFeatureProfile {
  readonly family: 'javascript';
  readonly supportedDialects: readonly JavaScriptDialect[];
  readonly supportedPolicies: readonly PolicyReference[];
}

export interface JavaScriptBackendFeatureProfile extends ConformanceFeatureProfileView {
  readonly backend: JavaScriptBackend;
  readonly backendRef: BackendReference;
  readonly supportsDialects: true;
}

const destinationPreferredArrayPolicy: PolicyReference = {
  surface: 'array',
  name: 'destination_preferred_array'
};

function javaScriptParseRequest(source: string): ParserRequest {
  return { source, language: 'javascript', dialect: 'javascript' };
}

function javaScriptProcessRequest(source: string): ProcessRequest {
  return { source, language: 'javascript' };
}

function analyzeJavaScriptModule(source: string): ParseResult<JavaScriptAnalysis> {
  return analyzeJavaScriptModuleWithBackend(source, 'kreuzberg-language-pack');
}

function analyzeJavaScriptModuleWithBackend(
  source: string,
  backend: JavaScriptBackend
): ParseResult<JavaScriptAnalysis> {
  if (backend !== 'kreuzberg-language-pack') {
    return {
      ok: false,
      diagnostics: [
        {
          severity: 'error',
          category: 'unsupported_feature',
          message: `Unsupported JavaScript backend ${backend}.`
        }
      ]
    };
  }

  const parsed = parseWithLanguagePack(javaScriptParseRequest(source));
  if (!parsed.ok) {
    return { ok: false, diagnostics: parsed.diagnostics };
  }

  const processed = processWithLanguagePack(javaScriptProcessRequest(source));
  if (!processed.ok || !processed.analysis) {
    return { ok: false, diagnostics: processed.diagnostics };
  }
  const importDiagnostics = structuredImportSourceDiagnostics(
    'javascript',
    processed.analysis.imports
  );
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
      kind: 'javascript',
      dialect: 'javascript',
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

export function javaScriptFeatureProfile(): JavaScriptFeatureProfile {
  return {
    family: 'javascript',
    supportedDialects: ['javascript'],
    supportedPolicies: [destinationPreferredArrayPolicy]
  };
}

export function javaScriptBackendFeatureProfile(
  backend: JavaScriptBackend = 'kreuzberg-language-pack'
): JavaScriptBackendFeatureProfile {
  return {
    backend,
    backendRef: KREUZBERG_LANGUAGE_PACK_BACKEND,
    supportsDialects: true,
    supportedPolicies: [destinationPreferredArrayPolicy]
  };
}

export function javaScriptPlanContext(
  backend: JavaScriptBackend = 'kreuzberg-language-pack'
): ConformanceFamilyPlanContext {
  const featureProfile = javaScriptBackendFeatureProfile(backend);
  return {
    familyProfile: javaScriptFeatureProfile(),
    featureProfile: {
      backend: featureProfile.backend,
      supportsDialects: featureProfile.supportsDialects,
      supportedPolicies: featureProfile.supportedPolicies
    }
  };
}

export function parseJavaScript(
  source: string,
  dialect: JavaScriptDialect
): ParseResult<JavaScriptAnalysis> {
  void dialect;
  return analyzeJavaScriptModule(source);
}

export function javaScriptBackends(): readonly JavaScriptBackend[] {
  return ['kreuzberg-language-pack'];
}

export function parseJavaScriptWithBackend(
  source: string,
  dialect: JavaScriptDialect,
  backend: JavaScriptBackend
): ParseResult<JavaScriptAnalysis> {
  void dialect;
  return analyzeJavaScriptModuleWithBackend(source, backend);
}

export function matchJavaScriptOwners(
  template: JavaScriptAnalysis,
  destination: JavaScriptAnalysis
): JavaScriptOwnerMatchResult {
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

export function mergeJavaScript(
  templateSource: string,
  destinationSource: string,
  dialect: JavaScriptDialect
): MergeResult<string> {
  return mergeCoreTemplate(
    {
      family: 'javascript',
      dialect,
      parserLanguage: 'javascript',
      sources: { incoming: templateSource, current: destinationSource }
    },
    destinationPreferredArrayPolicy
  );
}
