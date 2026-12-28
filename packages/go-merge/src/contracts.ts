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

export type GoDialect = 'go';
export type GoBackend = 'kreuzberg-language-pack';
export type GoOwnerKind = 'import' | 'declaration';

interface ModuleImport {
  readonly path: string;
  readonly matchKey: string;
}

interface ModuleDeclaration {
  readonly path: string;
  readonly matchKey: string;
}

export interface GoOwner {
  readonly path: string;
  readonly ownerKind: GoOwnerKind;
  readonly matchKey?: string;
}

export interface GoOwnerMatch {
  readonly templatePath: string;
  readonly destinationPath: string;
}

export interface GoOwnerMatchResult {
  readonly matched: readonly GoOwnerMatch[];
  readonly unmatchedTemplate: readonly string[];
  readonly unmatchedDestination: readonly string[];
}

export interface GoAnalysis {
  readonly kind: 'go';
  readonly dialect: GoDialect;
  readonly source: string;
  readonly owners: readonly GoOwner[];
  readonly imports: readonly ModuleImport[];
  readonly declarations: readonly ModuleDeclaration[];
}

export interface GoFeatureProfile extends FamilyFeatureProfile {
  readonly family: 'go';
  readonly supportedDialects: readonly GoDialect[];
  readonly supportedPolicies: readonly PolicyReference[];
}

export interface GoBackendFeatureProfile extends ConformanceFeatureProfileView {
  readonly backend: GoBackend;
  readonly backendRef: BackendReference;
  readonly supportsDialects: true;
}

const destinationPreferredArrayPolicy: PolicyReference = {
  surface: 'array',
  name: 'destination_preferred_array'
};

function goParseRequest(source: string): ParserRequest {
  return { source, language: 'go', dialect: 'go' };
}

function goProcessRequest(source: string): ProcessRequest {
  return { source, language: 'go' };
}

function analyzeGoModule(source: string): ParseResult<GoAnalysis> {
  const parsed = parseWithLanguagePack(goParseRequest(source));
  if (!parsed.ok) {
    return { ok: false, diagnostics: parsed.diagnostics };
  }

  const processed = processWithLanguagePack(goProcessRequest(source));
  if (!processed.ok || !processed.analysis) {
    return { ok: false, diagnostics: processed.diagnostics };
  }
  const importDiagnostics = structuredImportSourceDiagnostics('go', processed.analysis.imports);
  if (importDiagnostics.length > 0) {
    return { ok: false, diagnostics: importDiagnostics };
  }

  const imports = [...new Set(processed.analysis.imports.map((item) => item.source))].map(
    (matchKey, index) => ({ path: `/imports/${index}`, matchKey })
  );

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
      kind: 'go',
      dialect: 'go',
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

export function goFeatureProfile(): GoFeatureProfile {
  return {
    family: 'go',
    supportedDialects: ['go'],
    supportedPolicies: [destinationPreferredArrayPolicy]
  };
}

export function goBackendFeatureProfile(
  backend: GoBackend = 'kreuzberg-language-pack'
): GoBackendFeatureProfile {
  return {
    backend,
    backendRef: KREUZBERG_LANGUAGE_PACK_BACKEND,
    supportsDialects: true,
    supportedPolicies: [destinationPreferredArrayPolicy]
  };
}

export function goPlanContext(
  backend: GoBackend = 'kreuzberg-language-pack'
): ConformanceFamilyPlanContext {
  const featureProfile = goBackendFeatureProfile(backend);
  return {
    familyProfile: goFeatureProfile(),
    featureProfile: {
      backend: featureProfile.backend,
      supportsDialects: featureProfile.supportsDialects,
      supportedPolicies: featureProfile.supportedPolicies
    }
  };
}

export function goBackends(): readonly GoBackend[] {
  return ['kreuzberg-language-pack'];
}

export function parseGo(source: string, dialect: GoDialect): ParseResult<GoAnalysis> {
  void dialect;
  return analyzeGoModule(source);
}

export function matchGoOwners(template: GoAnalysis, destination: GoAnalysis): GoOwnerMatchResult {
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

const SNIPPET_PACKAGE = 'package structuredmergesnippet\n\n';

/** The kernel merges whole Go files, so a snippet needs a package clause. */
function isGoSnippet(source: string): boolean {
  return !/^(?:\s|;|\/\/[^\n]*(?:\n|$)|\/\*[\s\S]*?\*\/)*package\b/.test(source);
}

export function mergeGo(
  templateSource: string,
  destinationSource: string,
  dialect: GoDialect
): MergeResult<string> {
  const prefix =
    isGoSnippet(templateSource) && isGoSnippet(destinationSource) ? SNIPPET_PACKAGE : '';
  const result = mergeCoreTemplate(
    {
      family: 'go',
      dialect,
      parserLanguage: 'go',
      sources: { incoming: prefix + templateSource, current: prefix + destinationSource }
    },
    destinationPreferredArrayPolicy
  );
  return result.output === undefined
    ? result
    : { ...result, output: result.output.slice(prefix.length) };
}
