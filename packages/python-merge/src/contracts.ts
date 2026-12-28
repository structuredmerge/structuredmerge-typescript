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

export type PythonDialect = 'python';
export type PythonBackend = 'kreuzberg-language-pack';
export type PythonOwnerKind = 'import' | 'declaration';

interface ModuleImport {
  readonly path: string;
  readonly matchKey: string;
}

interface ModuleDeclaration {
  readonly path: string;
  readonly matchKey: string;
}

export interface PythonOwner {
  readonly path: string;
  readonly ownerKind: PythonOwnerKind;
  readonly matchKey?: string;
}

export interface PythonOwnerMatch {
  readonly templatePath: string;
  readonly destinationPath: string;
}

export interface PythonOwnerMatchResult {
  readonly matched: readonly PythonOwnerMatch[];
  readonly unmatchedTemplate: readonly string[];
  readonly unmatchedDestination: readonly string[];
}

export interface PythonAnalysis {
  readonly kind: 'python';
  readonly dialect: PythonDialect;
  readonly source: string;
  readonly owners: readonly PythonOwner[];
  readonly imports: readonly ModuleImport[];
  readonly declarations: readonly ModuleDeclaration[];
}

export interface PythonFeatureProfile extends FamilyFeatureProfile {
  readonly family: 'python';
  readonly supportedDialects: readonly PythonDialect[];
  readonly supportedPolicies: readonly PolicyReference[];
}

export interface PythonBackendFeatureProfile extends ConformanceFeatureProfileView {
  readonly backend: PythonBackend;
  readonly backendRef: BackendReference;
  readonly supportsDialects: true;
}

const destinationPreferredArrayPolicy: PolicyReference = {
  surface: 'array',
  name: 'destination_preferred_array'
};

function pythonParseRequest(source: string): ParserRequest {
  return { source, language: 'python', dialect: 'python' };
}

function pythonProcessRequest(source: string): ProcessRequest {
  return { source, language: 'python' };
}

function analyzePythonModule(source: string): ParseResult<PythonAnalysis> {
  return analyzePythonModuleWithBackend(source, 'kreuzberg-language-pack');
}

function analyzePythonModuleWithBackend(
  source: string,
  backend: PythonBackend
): ParseResult<PythonAnalysis> {
  if (backend !== 'kreuzberg-language-pack') {
    return {
      ok: false,
      diagnostics: [
        {
          severity: 'error',
          category: 'unsupported_feature',
          message: `Unsupported Python backend ${backend}.`
        }
      ]
    };
  }

  const parsed = parseWithLanguagePack(pythonParseRequest(source));
  if (!parsed.ok) {
    return { ok: false, diagnostics: parsed.diagnostics };
  }

  const processed = processWithLanguagePack(pythonProcessRequest(source));
  if (!processed.ok || !processed.analysis) {
    return { ok: false, diagnostics: processed.diagnostics };
  }
  const importDiagnostics = structuredImportSourceDiagnostics('python', processed.analysis.imports);
  if (importDiagnostics.length > 0) {
    return { ok: false, diagnostics: importDiagnostics };
  }

  const imports = processed.analysis.imports.map((item, index) => {
    return {
      path: `/imports/${index}`,
      matchKey: item.source
    };
  });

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
      kind: 'python',
      dialect: 'python',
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

export function pythonFeatureProfile(): PythonFeatureProfile {
  return {
    family: 'python',
    supportedDialects: ['python'],
    supportedPolicies: [destinationPreferredArrayPolicy]
  };
}

export function pythonBackendFeatureProfile(
  backend: PythonBackend = 'kreuzberg-language-pack'
): PythonBackendFeatureProfile {
  return {
    backend,
    backendRef: KREUZBERG_LANGUAGE_PACK_BACKEND,
    supportsDialects: true,
    supportedPolicies: [destinationPreferredArrayPolicy]
  };
}

export function pythonPlanContext(
  backend: PythonBackend = 'kreuzberg-language-pack'
): ConformanceFamilyPlanContext {
  const featureProfile = pythonBackendFeatureProfile(backend);
  return {
    familyProfile: pythonFeatureProfile(),
    featureProfile: {
      backend: featureProfile.backend,
      supportsDialects: featureProfile.supportsDialects,
      supportedPolicies: featureProfile.supportedPolicies
    }
  };
}

export function parsePython(source: string, dialect: PythonDialect): ParseResult<PythonAnalysis> {
  void dialect;
  return analyzePythonModule(source);
}

export function pythonBackends(): readonly PythonBackend[] {
  return ['kreuzberg-language-pack'];
}

export function parsePythonWithBackend(
  source: string,
  dialect: PythonDialect,
  backend: PythonBackend
): ParseResult<PythonAnalysis> {
  void dialect;
  return analyzePythonModuleWithBackend(source, backend);
}

export function matchPythonOwners(
  template: PythonAnalysis,
  destination: PythonAnalysis
): PythonOwnerMatchResult {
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

export function mergePython(
  templateSource: string,
  destinationSource: string,
  dialect: PythonDialect
): MergeResult<string> {
  return mergePythonWithBackend(
    templateSource,
    destinationSource,
    dialect,
    'kreuzberg-language-pack'
  );
}

export function mergePythonWithBackend(
  templateSource: string,
  destinationSource: string,
  dialect: PythonDialect,
  backend: PythonBackend
): MergeResult<string> {
  if (backend !== 'kreuzberg-language-pack' || dialect !== 'python') {
    return {
      ok: false,
      diagnostics: [
        {
          severity: 'error',
          category: 'unsupported_feature',
          message: 'Unsupported Python backend or dialect.'
        }
      ],
      policies: []
    };
  }
  return mergeCoreTemplate(
    {
      family: 'python',
      parserLanguage: 'python',
      sources: { incoming: templateSource, current: destinationSource }
    },
    destinationPreferredArrayPolicy
  );
}
