import peggy from 'peggy';
import {
  getParser,
  hasLanguage,
  init,
  process as processWithKreuzbergLanguagePack,
  type Node,
  type Span
} from '@kreuzberg/tree-sitter-language-pack';

export interface AnalysisHandle {
  readonly kind: string;
}

export interface ParserRequest {
  readonly source: string;
  readonly language: string;
  readonly dialect?: string;
}

export interface BackendReference {
  readonly id: string;
  readonly family: string;
}

export type DiagnosticSeverity = 'info' | 'warning' | 'error';

export type DiagnosticCategory = 'parse_error' | 'unsupported_feature';

export interface Diagnostic {
  readonly severity: DiagnosticSeverity;
  readonly category: DiagnosticCategory;
  readonly message: string;
  readonly path?: string;
}

export type PolicySurface = 'fallback' | 'array';

export interface PolicyReference {
  readonly surface: PolicySurface;
  readonly name: string;
}

export interface ParseResult<TAnalysis> {
  readonly ok: boolean;
  readonly diagnostics: readonly Diagnostic[];
  readonly analysis?: TAnalysis;
  readonly policies?: readonly PolicyReference[];
}

export interface AdapterInfo {
  readonly backend: string;
  readonly backendRef?: BackendReference;
  readonly supportsDialects: boolean;
  readonly supportedPolicies?: readonly PolicyReference[];
}

export interface FeatureProfile {
  readonly backend: string;
  readonly backendRef?: BackendReference;
  readonly supportsDialects: boolean;
  readonly supportedPolicies?: readonly PolicyReference[];
}

export interface ParserIdentity {
  readonly name: string;
  readonly version: string;
  readonly implementation: string;
}

export interface LanguageVersion {
  readonly version: string;
  readonly dialect?: string;
}

export interface BackendCapability {
  readonly backendRef: BackendReference;
  readonly language: string;
  readonly parserIdentity: ParserIdentity;
  readonly languageVersion: LanguageVersion;
  readonly parseErrorBehavior: string;
  readonly sourceSpanSupport: string;
  readonly sourceFragmentSupport: string;
  readonly renderStrategies: readonly string[];
  readonly semanticRoleSupport: string;
  readonly normalizedTreeSupport: boolean;
  readonly nativeNodeAccess: boolean;
  readonly knownNodeKinds?: readonly string[];
  readonly knownFields?: readonly string[];
  readonly grammarInventory?: string;
  readonly diagnostics: readonly string[];
}

export interface ParseErrorNode {
  readonly kind: string;
  readonly span: SourceSpan;
  readonly message: string;
}

export interface ParseErrorTolerance {
  readonly backendRef: BackendReference;
  readonly language: string;
  readonly behavior: string;
  readonly toleratesErrors: boolean;
  readonly errorNodes: readonly ParseErrorNode[];
  readonly diagnostics: readonly string[];
}

export interface NativeParserProvider {
  readonly id: string;
  readonly family: string;
  readonly language: string;
  readonly operations: readonly string[];
  readonly retainsNativeTree: boolean;
  readonly nativeTreeVisibility: string;
  readonly metadataPolicy: string;
}

export interface NativeProviderMetadata {
  readonly provider_id: string;
  readonly family: string;
  readonly host_language: string;
  readonly target_language: string;
  readonly parser_name: string;
  readonly parser_version: string;
  readonly language_version: string;
  readonly dialect: string;
  readonly parse_error_behavior: string;
  readonly source_span_support: string;
  readonly render_support: string;
  readonly semantic_role_support: string;
  readonly retains_native_tree: boolean;
  readonly native_tree_visibility: string;
  readonly metadata_policy: string;
  readonly diagnostics: readonly string[];
}

export interface NormalizedParseResult {
  readonly ok: boolean;
  readonly backendCapability: BackendCapability;
  readonly rootId: string;
  readonly nodes: readonly NormalizedTreeNode[];
  readonly parseErrorTolerance: ParseErrorTolerance;
  readonly sourceFragmentsAvailable: boolean;
  readonly diagnostics: readonly string[];
  readonly metadata: Readonly<Record<string, Readonly<Record<string, string>>>>;
}

export interface TreeHaverProfile {
  readonly profileId: string;
  readonly language: string;
  readonly backendRef: BackendReference;
  readonly providerId: string;
  readonly nodeRoles: readonly NodeRole[];
  readonly normalizedNodeFields: readonly string[];
  readonly optionalNodeFeatures: readonly string[];
  readonly unsupportedDefaults: Readonly<Record<string, string>>;
  readonly capability: BackendCapability;
  readonly fixtureSlices: readonly string[];
  readonly diagnostics: readonly string[];
}

export interface EditProjectionSupport {
  readonly backendRef: BackendReference;
  readonly language: string;
  readonly supportsEditProjection: boolean;
  readonly nativeEditTarget: string;
  readonly normalizedEditTarget: string;
  readonly supportedOperations: readonly string[];
  readonly requiredNodeFields: readonly string[];
  readonly correlationKeys: readonly string[];
  readonly preservesSourceFragments: boolean;
  readonly unsupportedReason?: string;
  readonly diagnostics: readonly string[];
}

export interface LibraryPathValidation {
  readonly path: string;
  readonly valid: boolean;
  readonly errors: readonly string[];
}

export type BackendAvailabilityStatus = 'available' | 'unavailable' | 'unknown';

export interface BackendAvailabilityCheck {
  readonly name: string;
  readonly status: BackendAvailabilityStatus;
  readonly required: boolean;
  readonly diagnostics: readonly string[];
}

export interface BackendAvailabilityReport {
  readonly backendRef: BackendReference;
  readonly status: BackendAvailabilityStatus;
  readonly checks: readonly BackendAvailabilityCheck[];
  readonly diagnostics: readonly string[];
}

export type ProviderDiagnosticsStatus = 'clean' | 'warning' | 'blocked';

export interface ProviderDiagnostic {
  readonly severity: DiagnosticSeverity;
  readonly category: string;
  readonly code: string;
  readonly message: string;
  readonly path: string;
  readonly blocking: boolean;
}

export interface ProviderDiagnosticsReport {
  readonly providerId: string;
  readonly backendRef: BackendReference;
  readonly language: string;
  readonly status: ProviderDiagnosticsStatus;
  readonly diagnostics: readonly ProviderDiagnostic[];
}

export interface EditProjectionOperationRequest {
  readonly operation: string;
  readonly targetNodeId: string;
  readonly targetNodePath: string;
  readonly replacementSource: string;
}

export interface EditProjectionExecutionRequest {
  readonly providerId: string;
  readonly backendRef: BackendReference;
  readonly language: string;
  readonly source: string;
  readonly operations: readonly EditProjectionOperationRequest[];
}

export interface AppliedEditProjectionOperation {
  readonly operation: string;
  readonly targetNodeId: string;
  readonly correlationKey: string;
  readonly correlationValue: string;
}

export interface EditProjectionExecutionResult {
  readonly ok: boolean;
  readonly status: 'applied' | 'rejected';
  readonly source: string;
  readonly appliedOperations: readonly AppliedEditProjectionOperation[];
  readonly diagnostics: readonly ProviderDiagnostic[];
}

export type EditProjectionProviderOperationStatus = 'implemented' | 'planned' | 'unsupported';

export interface EditProjectionProviderOperation {
  readonly operation: string;
  readonly status: EditProjectionProviderOperationStatus;
  readonly nodeScope: string;
  readonly correlationKeys: readonly string[];
  readonly fixtureSlices: readonly string[];
  readonly formattingPreservation: string;
  readonly diagnostics: readonly string[];
}

export interface EditProjectionProviderMatrixEntry {
  readonly providerId: string;
  readonly backendRef: BackendReference;
  readonly language: string;
  readonly formattingPreservation: string;
  readonly preservesSourceFragments: boolean;
  readonly operations: readonly EditProjectionProviderOperation[];
}

export interface EditProjectionProviderMatrix {
  readonly operations: readonly string[];
  readonly providers: readonly EditProjectionProviderMatrixEntry[];
  readonly diagnostics: readonly string[];
}

export interface OrderedSiblingEdge {
  readonly parentId: string;
  readonly nodeId: string;
  readonly previousSiblingId?: string;
  readonly nextSiblingId?: string;
}

export interface OrderedTreePrimitives {
  readonly rootId: string;
  readonly childOrder: Readonly<Record<string, readonly string[]>>;
  readonly siblingEdges: readonly OrderedSiblingEdge[];
  readonly diagnostics: readonly string[];
}

export interface ParserAdapter<TAnalysis extends AnalysisHandle> {
  readonly info: AdapterInfo;
  parse(request: ParserRequest): ParseResult<TAnalysis>;
}

export interface ParserDiagnostics {
  readonly backend: string;
  readonly backendRef?: BackendReference;
  readonly diagnostics: readonly Diagnostic[];
}

export interface ProcessRequest {
  readonly source: string;
  readonly language: string;
}

export interface ProcessSpan {
  readonly startByte: number;
  readonly endByte: number;
  readonly startRow: number;
  readonly startCol: number;
  readonly endRow: number;
  readonly endCol: number;
}

export interface ByteRange {
  readonly startByte: number;
  readonly endByte: number;
}

export interface SourcePoint {
  readonly row: number;
  readonly column: number;
}

export interface SourceSpan {
  readonly range: ByteRange;
  readonly startPoint: SourcePoint;
  readonly endPoint: SourcePoint;
}

export type NodeRole =
  | 'structural'
  | 'token'
  | 'trivia'
  | 'comment'
  | 'delimiter'
  | 'separator'
  | 'virtual'
  | 'error'
  | 'opaque';

export interface NormalizedTreeNode {
  readonly id: string;
  readonly kind: string;
  readonly role: NodeRole;
  readonly parentId?: string;
  readonly childIds: readonly string[];
  readonly span: SourceSpan;
  readonly fieldName?: string;
  readonly named: boolean;
  readonly anonymous: boolean;
  readonly hasSourceText: boolean;
  readonly sourceFragment: string;
  readonly backendKind?: string;
  readonly semanticRoles: readonly string[];
  readonly backendRoles: readonly string[];
  readonly unsupportedFeatures: readonly string[];
  readonly metadata: Readonly<Record<string, Readonly<Record<string, string>>>>;
}

export interface SourceFragment {
  readonly text: string;
  readonly span: SourceSpan;
  readonly available: boolean;
  readonly strategy: string;
  readonly byteLength: number;
  readonly diagnostics: readonly string[];
}

export function nodeRoles(): readonly NodeRole[] {
  return [
    'structural',
    'token',
    'trivia',
    'comment',
    'delimiter',
    'separator',
    'virtual',
    'error',
    'opaque'
  ];
}

export interface ByteEditSpan {
  readonly startByte: number;
  readonly oldEndByte: number;
  readonly newEndByte: number;
  readonly startPoint: SourcePoint;
  readonly oldEndPoint: SourcePoint;
  readonly newEndPoint: SourcePoint;
}

export type BinaryScalarValue =
  | { readonly kind: 'string'; readonly value: string }
  | { readonly kind: 'integer'; readonly value: number }
  | { readonly kind: 'float'; readonly value: number }
  | { readonly kind: 'boolean'; readonly value: boolean }
  | { readonly kind: 'enum'; readonly symbol: string; readonly rawValue: number }
  | { readonly kind: 'bytes'; readonly encoding: string; readonly value: string }
  | { readonly kind: 'timestamp'; readonly value: string }
  | { readonly kind: 'opaque'; readonly format: string; readonly description: string }
  | { readonly kind: 'null' };

export interface BinaryRenderPolicy {
  readonly schemaPath: string;
  readonly byteRange?: ByteRange;
  readonly operation: string;
  readonly disposition: string;
  readonly reason: string;
}

export interface BinaryDiagnostic {
  readonly severity: string;
  readonly category: string;
  readonly message: string;
  readonly schemaPath: string;
  readonly byteRange?: ByteRange;
}

export interface BinaryNestedDispatch {
  readonly schemaPath: string;
  readonly family: string;
  readonly status: string;
}

export interface BinaryPayloadRegion {
  readonly kind: string;
  readonly schemaPath: string;
  readonly byteRange: ByteRange;
  readonly expectedHex: string;
}

export interface BinaryRawPayload {
  readonly encoding: string;
  readonly value: string;
  readonly byteLength: number;
  readonly regions: readonly BinaryPayloadRegion[];
}

export interface BinaryMergeReport {
  readonly format: string;
  readonly schema: string;
  readonly matchedSchemaPaths: readonly string[];
  readonly preservedRanges: readonly ByteRange[];
  readonly rewrittenNodes: readonly string[];
  readonly checksumUpdates: readonly string[];
  readonly nestedDispatches: readonly BinaryNestedDispatch[];
  readonly diagnostics: readonly BinaryDiagnostic[];
}

export interface ZipArchiveInfo {
  readonly format: string;
  readonly schema: string;
  readonly entryCount: number;
  readonly centralDirectoryRange: ByteRange;
}

export interface ZipArchiveEntry {
  readonly path: string;
  readonly normalizedPath: string;
  readonly directory: boolean;
  readonly compression: string;
  readonly compressedSize: number;
  readonly uncompressedSize: number;
  readonly crc32: string;
  readonly localHeaderRange: ByteRange;
  readonly dataRange: ByteRange;
  readonly centralDirectoryRange: ByteRange;
}

export interface ZipMemberDecision {
  readonly normalizedPath: string;
  readonly operation: string;
  readonly disposition: string;
  readonly nestedFamily?: string;
  readonly reason: string;
}

export interface ZipUnsafeEntry {
  readonly path: string;
  readonly normalizedPath: string;
  readonly category: string;
  readonly reason: string;
}

export interface ZipFamilyReport {
  readonly archive: ZipArchiveInfo;
  readonly entries: readonly ZipArchiveEntry[];
  readonly memberDecisions: readonly ZipMemberDecision[];
  readonly unsafeEntries?: readonly ZipUnsafeEntry[];
  readonly mergeReport: BinaryMergeReport;
}

export function byteRangeLength(range: ByteRange): number {
  return byteRangeIsValid(range) ? range.endByte - range.startByte : 0;
}

export function byteRangeIsValid(range: ByteRange): boolean {
  return range.startByte >= 0 && range.endByte >= range.startByte;
}

export function byteRangeContainsByte(range: ByteRange, offset: number): boolean {
  return byteRangeIsValid(range) && offset >= range.startByte && offset < range.endByte;
}

export function byteRangeContainsRange(range: ByteRange, other: ByteRange): boolean {
  return (
    byteRangeIsValid(range) &&
    byteRangeIsValid(other) &&
    other.startByte >= range.startByte &&
    other.endByte <= range.endByte
  );
}

export function byteRangeOverlaps(range: ByteRange, other: ByteRange): boolean {
  return (
    byteRangeIsValid(range) &&
    byteRangeIsValid(other) &&
    range.startByte < other.endByte &&
    other.startByte < range.endByte
  );
}

export function sliceByteRange(source: string, range: ByteRange): string {
  const sourceBytes = Buffer.from(source, 'utf8');
  if (!byteRangeIsValid(range) || range.endByte > sourceBytes.length) {
    throw new RangeError(
      `invalid byte range [${range.startByte}, ${range.endByte}) for source length ${sourceBytes.length}`
    );
  }

  return sourceBytes.subarray(range.startByte, range.endByte).toString('utf8');
}

export function extractSourceFragment(
  source: string,
  span: SourceSpan,
  strategy: string
): SourceFragment {
  try {
    const text = sliceByteRange(source, span.range);

    return {
      text,
      span,
      available: true,
      strategy,
      byteLength: Buffer.from(text, 'utf8').length,
      diagnostics: []
    };
  } catch (error) {
    return {
      text: '',
      span,
      available: false,
      strategy,
      byteLength: 0,
      diagnostics: [error instanceof Error ? error.message : String(error)]
    };
  }
}

export function byteOffsetForPoint(source: string, point: SourcePoint): number {
  if (point.row < 0 || point.column < 0) {
    throw new RangeError(`invalid source point (${point.row}, ${point.column})`);
  }

  const sourceBytes = Buffer.from(source, 'utf8');
  let row = 0;
  let column = 0;
  for (const [offset, value] of sourceBytes.entries()) {
    if (row === point.row && column === point.column) {
      return offset;
    }
    if (value === 10) {
      row += 1;
      column = 0;
    } else {
      column += 1;
    }
  }
  if (row === point.row && column === point.column) {
    return sourceBytes.length;
  }

  throw new RangeError(`source point (${point.row}, ${point.column}) is outside source`);
}

export function byteEditOldRange(edit: ByteEditSpan): ByteRange {
  return { startByte: edit.startByte, endByte: edit.oldEndByte };
}

export function byteEditNewRange(edit: ByteEditSpan): ByteRange {
  return { startByte: edit.startByte, endByte: edit.newEndByte };
}

export function byteEditDelta(edit: ByteEditSpan): number {
  return edit.newEndByte - edit.oldEndByte;
}

export interface ProcessStructureItem {
  readonly kind: string;
  readonly name?: string;
  readonly span: ProcessSpan;
}

export interface ProcessImportInfo {
  readonly source: string;
  readonly sourceKind: 'module' | 'raw_source';
  readonly items: readonly string[];
  readonly span: ProcessSpan;
}

export function structuredImportSourceDiagnostics(
  language: string,
  imports: readonly ProcessImportInfo[]
): readonly Diagnostic[] {
  if (imports.every((item) => item.sourceKind === 'module')) {
    return [];
  }

  return [
    {
      severity: 'error',
      category: 'unsupported_feature',
      message: `tree-sitter-language-pack did not provide structured import module fields for ${language}; report this as a backend import-record bug.`
    }
  ];
}

export interface ProcessDiagnostic {
  readonly message: string;
  readonly severity: string;
}

export interface LanguagePackAnalysis extends AnalysisHandle {
  readonly kind: string;
  readonly language: string;
  readonly dialect?: string;
  readonly rootType: string;
  readonly hasError: boolean;
  readonly backendRef: BackendReference;
}

export interface LanguagePackProcessAnalysis extends AnalysisHandle {
  readonly kind: 'tree-sitter-process';
  readonly language: string;
  readonly structure: readonly ProcessStructureItem[];
  readonly imports: readonly ProcessImportInfo[];
  readonly diagnostics: readonly ProcessDiagnostic[];
  readonly backendRef: BackendReference;
}

export interface KaitaiByteSpan {
  readonly startByte: number;
  readonly endByte: number;
}

export interface KaitaiTreeNode {
  readonly kind: string;
  readonly schemaPath: string;
  readonly span: KaitaiByteSpan;
  readonly fields: Readonly<Record<string, unknown>>;
  readonly children: readonly KaitaiTreeNode[];
}

export interface KaitaiTreeAnalysis extends AnalysisHandle {
  readonly kind: 'kaitai-tree';
  readonly schema: string;
  readonly sourceByteLength?: number;
  readonly root: KaitaiTreeNode;
  readonly backendRef: BackendReference;
  readonly diagnostics?: readonly BinaryDiagnostic[];
}

export interface PeggyParser {
  parse(source: string): unknown;
}

export const KREUZBERG_LANGUAGE_PACK_BACKEND: BackendReference = {
  id: 'kreuzberg-language-pack',
  family: 'tree-sitter'
};
export const PEGGY_BACKEND: BackendReference = {
  id: 'peggy',
  family: 'peg'
};
export const KAITAI_STRUCT_BACKEND: BackendReference = {
  id: 'kaitai-struct',
  family: 'kaitai'
};

export const languagePackAdapterInfo: AdapterInfo = {
  backend: KREUZBERG_LANGUAGE_PACK_BACKEND.id,
  backendRef: KREUZBERG_LANGUAGE_PACK_BACKEND,
  supportsDialects: false
};
export const peggyAdapterInfo: AdapterInfo = {
  backend: PEGGY_BACKEND.id,
  backendRef: PEGGY_BACKEND,
  supportsDialects: false
};
export const peggyFeatureProfile: FeatureProfile = {
  backend: PEGGY_BACKEND.id,
  backendRef: PEGGY_BACKEND,
  supportsDialects: false
};
export const kaitaiAdapterInfo: AdapterInfo = {
  backend: KAITAI_STRUCT_BACKEND.id,
  backendRef: KAITAI_STRUCT_BACKEND,
  supportsDialects: false
};
export const kaitaiFeatureProfile: FeatureProfile = {
  backend: KAITAI_STRUCT_BACKEND.id,
  backendRef: KAITAI_STRUCT_BACKEND,
  supportsDialects: false
};

const initializedLanguages = new Set<string>();
const backendRegistry = new Map<string, BackendReference>([
  [KREUZBERG_LANGUAGE_PACK_BACKEND.id, KREUZBERG_LANGUAGE_PACK_BACKEND],
  [PEGGY_BACKEND.id, PEGGY_BACKEND],
  [KAITAI_STRUCT_BACKEND.id, KAITAI_STRUCT_BACKEND]
]);
let currentBackend: string | undefined;

export const MAX_LIBRARY_PATH_LENGTH = 4096;

const VALID_LIBRARY_FILENAME_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]*$/u;
const VALID_LANGUAGE_NAME_PATTERN = /^[a-z][a-z0-9_]*$/u;
const VALID_SYMBOL_NAME_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/u;
const VERSIONED_SHARED_OBJECT_PATTERN = /\.so\.\d+$/u;

export function registerBackend(backend: BackendReference): void {
  backendRegistry.set(backend.id, { ...backend });
}

export function backendReference(id: string): BackendReference | undefined {
  const backend = backendRegistry.get(id);

  return backend ? { ...backend } : undefined;
}

export function registeredBackends(): BackendReference[] {
  return [...backendRegistry.values()].map((backend) => ({ ...backend }));
}

export function validateLibraryPath(libraryPath: string): LibraryPathValidation {
  const errors = libraryPathErrors(libraryPath);

  return {
    path: libraryPath,
    valid: errors.length === 0,
    errors
  };
}

export function libraryPathErrors(libraryPath: string): string[] {
  const errors: string[] = [];

  if (libraryPath.length === 0) {
    errors.push('path_empty');
  }
  if (libraryPath.length > MAX_LIBRARY_PATH_LENGTH) {
    errors.push('path_too_long');
  }
  if (libraryPath.includes('\0')) {
    errors.push('path_contains_null_byte');
  }
  if (!libraryPath.startsWith('/') && !windowsAbsolutePath(libraryPath)) {
    errors.push('path_not_absolute');
  }

  const segments = libraryPath.split(/[\\/]/u);
  if (segments.includes('..')) {
    errors.push('path_contains_parent_traversal');
  }
  if (segments.includes('.')) {
    errors.push('path_contains_current_directory_traversal');
  }
  if (!hasAllowedLibraryExtension(libraryPath)) {
    errors.push('path_extension_not_allowed');
  }

  const filename = libraryFilename(libraryPath);
  if (!VALID_LIBRARY_FILENAME_PATTERN.test(filename)) {
    errors.push('filename_contains_invalid_characters');
  }

  return errors;
}

export function safeLanguageName(name: string): boolean {
  return VALID_LANGUAGE_NAME_PATTERN.test(name);
}

export function sanitizeLanguageName(name: string): string | undefined {
  const sanitized = name.toLowerCase().replace(/[^a-z0-9_]/gu, '');

  return safeLanguageName(sanitized) ? sanitized : undefined;
}

export function safeSymbolName(symbol: string): boolean {
  return VALID_SYMBOL_NAME_PATTERN.test(symbol);
}

export function safeBackendName(name: string): boolean {
  return name === 'auto' || backendRegistry.has(name);
}

export function buildBackendAvailabilityReport(
  backendRef: BackendReference,
  checks: readonly BackendAvailabilityCheck[]
): BackendAvailabilityReport {
  if (checks.length === 0) {
    return {
      backendRef,
      status: 'unknown',
      checks,
      diagnostics: ['backend availability unknown: no checks supplied']
    };
  }

  const diagnostics: string[] = [];
  let status: BackendAvailabilityStatus = 'available';
  for (const check of checks) {
    if (check.required && check.status !== 'available') {
      status = 'unavailable';
      diagnostics.push(`backend unavailable: required check ${check.name} is ${check.status}`);
    }
  }

  return { backendRef, status, checks, diagnostics };
}

export function buildProviderDiagnosticsReport(
  providerId: string,
  backendRef: BackendReference,
  language: string,
  diagnostics: readonly ProviderDiagnostic[]
): ProviderDiagnosticsReport {
  let status: ProviderDiagnosticsStatus = 'clean';
  for (const diagnostic of diagnostics) {
    if (diagnostic.blocking) {
      status = 'blocked';
      break;
    }
    if (diagnostic.severity === 'warning') {
      status = 'warning';
    }
  }

  return { providerId, backendRef, language, status, diagnostics };
}

export function buildEditProjectionExecutionResult(
  source: string,
  appliedOperations: readonly AppliedEditProjectionOperation[],
  diagnostics: readonly ProviderDiagnostic[]
): EditProjectionExecutionResult {
  if (diagnostics.some((diagnostic) => diagnostic.blocking)) {
    return {
      ok: false,
      status: 'rejected',
      source,
      appliedOperations: [],
      diagnostics
    };
  }

  return {
    ok: true,
    status: 'applied',
    source,
    appliedOperations,
    diagnostics
  };
}

export function buildEditProjectionProviderMatrix(
  operations: readonly string[],
  providers: readonly EditProjectionProviderMatrixEntry[],
  diagnostics: readonly string[]
): EditProjectionProviderMatrix {
  return { operations, providers, diagnostics };
}

export function currentBackendId(): string | undefined {
  return currentBackend;
}

export function withBackend<T>(backendId: string, fn: () => T): T {
  if (!backendRegistry.has(backendId)) {
    throw new Error(`Unknown tree-haver backend ${backendId}.`);
  }

  const previousBackend = currentBackend;
  currentBackend = backendId;
  try {
    return fn();
  } finally {
    currentBackend = previousBackend;
  }
}

function windowsAbsolutePath(libraryPath: string): boolean {
  return /^[A-Za-z]:[\\/]/u.test(libraryPath);
}

function hasAllowedLibraryExtension(libraryPath: string): boolean {
  const normalizedPath = libraryPath.toLowerCase();

  return (
    normalizedPath.endsWith('.so') ||
    VERSIONED_SHARED_OBJECT_PATTERN.test(normalizedPath) ||
    normalizedPath.endsWith('.dylib') ||
    normalizedPath.endsWith('.dll')
  );
}

function libraryFilename(libraryPath: string): string {
  return libraryPath.split(/[\\/]/u).at(-1) ?? '';
}

export function createPeggyParser(
  grammar: string,
  options?: peggy.ParserBuildOptions
): PeggyParser {
  return peggy.generate(grammar, { ...options, output: 'parser' }) as PeggyParser;
}

export function parseWithPeggy(
  source: string,
  parser: PeggyParser
): ParseResult<{ kind: 'peggy'; backendRef: BackendReference }> {
  try {
    parser.parse(source);
    return {
      ok: true,
      diagnostics: [],
      analysis: {
        kind: 'peggy',
        backendRef: PEGGY_BACKEND
      }
    };
  } catch (error) {
    return {
      ok: false,
      diagnostics: [
        {
          severity: 'error',
          category: 'parse_error',
          message: error instanceof Error ? error.message : 'Peggy parse failed.'
        }
      ]
    };
  }
}

function ensureLanguagePackLanguage(language: string): void {
  if (initializedLanguages.has(language) || hasLanguage(language)) {
    initializedLanguages.add(language);
    return;
  }

  init({ languages: [language] });
  initializedLanguages.add(language);
}

function normalizeStructureKind(kind: string): string {
  return kind.toLowerCase();
}

function languagePackRoot(language: string, source: string): Node {
  ensureLanguagePackLanguage(language);
  const tree = getParser(language).parse(source);
  if (!tree) {
    throw new Error(`tree-sitter-language-pack did not return a tree for ${language}.`);
  }
  return tree.rootNode();
}

function namedChildren(node: Node): Node[] {
  const children: Node[] = [];
  for (let index = 0; index < node.namedChildCount(); index++) {
    const child = node.namedChild(index);
    if (child && !child.isExtra()) children.push(child);
  }
  return children;
}

function nodeProcessSpan(node: Node): ProcessSpan {
  const start = node.startPosition();
  const end = node.endPosition();
  return {
    startByte: node.startByte(),
    endByte: node.endByte(),
    startRow: start.row,
    startCol: start.column,
    endRow: end.row,
    endCol: end.column
  };
}

function processSpan(span: Span | undefined): ProcessSpan | undefined {
  if (!span) return undefined;
  const { startByte, endByte, startLine, startColumn, endLine, endColumn } = span;
  if (
    startByte === undefined ||
    endByte === undefined ||
    startLine === undefined ||
    startColumn === undefined ||
    endLine === undefined ||
    endColumn === undefined
  )
    return undefined;
  return {
    startByte,
    endByte,
    startRow: startLine,
    startCol: startColumn,
    endRow: endLine,
    endCol: endColumn
  };
}

function declarationName(node: Node): Node {
  let current = node;
  let nested = current.childByFieldName('declarator');
  while (nested) {
    current = nested;
    nested = current.childByFieldName('declarator');
  }
  return current;
}

function projectLanguagePackMetadata(
  language: string,
  source: string,
  fallbackStructure: readonly ProcessStructureItem[],
  fallbackImports: readonly ProcessImportInfo[]
): Pick<LanguagePackProcessAnalysis, 'structure' | 'imports'> {
  if (!['c', 'cpp', 'csharp', 'typescript', 'tsx'].includes(language)) {
    return { structure: fallbackStructure, imports: fallbackImports };
  }

  const bytes = Buffer.from(source);
  const text = (node: Node) => bytes.toString('utf8', node.startByte(), node.endByte());
  const imports: ProcessImportInfo[] = [];
  const functions: ProcessStructureItem[] = [];
  for (const node of namedChildren(languagePackRoot(language, source))) {
    const kind = node.kind();
    const span = nodeProcessSpan(node);
    if (kind === 'preproc_include') {
      const path = node.childByFieldName('path');
      if (path) {
        const specifier = text(path);
        const literal = path.kind() === 'system_lib_string' || path.kind() === 'string_literal';
        imports.push({
          source: literal ? specifier.slice(1, -1) : specifier,
          sourceKind: 'module',
          items: [],
          span
        });
      }
    } else if (kind === 'using_directive') {
      const target = namedChildren(node).at(-1);
      if (target) imports.push({ source: text(target), sourceKind: 'module', items: [], span });
    } else if (kind === 'import_statement') {
      const target = node.childByFieldName('source');
      if (!target) continue;
      const clause = namedChildren(node).find((child) => child.kind() === 'import_clause');
      const items: string[] = [];
      if (clause) {
        for (const child of namedChildren(clause)) {
          if (child.kind() === 'identifier') items.push(text(child));
          if (child.kind() === 'namespace_import') items.push('*');
          if (child.kind() === 'named_imports') {
            for (const specifier of namedChildren(child)) {
              const name = specifier.childByFieldName('name');
              if (name) items.push(text(name));
            }
          }
        }
      }
      imports.push({ source: text(target).slice(1, -1), sourceKind: 'module', items, span });
    } else if (kind === 'function_definition') {
      const declarator = node.childByFieldName('declarator');
      if (declarator)
        functions.push({ kind: 'function', name: text(declarationName(declarator)), span });
    }
  }

  return {
    structure: language === 'c' || language === 'cpp' ? functions : fallbackStructure,
    imports
  };
}

export function processWithLanguagePack(
  request: ProcessRequest
): ParseResult<LanguagePackProcessAnalysis> {
  try {
    ensureLanguagePackLanguage(request.language);
    const result = processWithKreuzbergLanguagePack(request.source, {
      language: request.language,
      structure: true,
      imports: true,
      diagnostics: true
    });

    return {
      ok: true,
      diagnostics: [],
      analysis: {
        kind: 'tree-sitter-process',
        language: result.language ?? request.language,
        ...projectLanguagePackMetadata(
          request.language,
          request.source,
          (result.structure ?? []).flatMap(({ kind, name, span }) => {
            const location = processSpan(span);
            return kind && location
              ? [{ kind: normalizeStructureKind(kind), ...(name ? { name } : {}), span: location }]
              : [];
          }),
          (result.imports ?? []).flatMap(({ source, items, span }) => {
            const location = processSpan(span);
            return source !== undefined && location
              ? [{ source, sourceKind: 'raw_source', items: items ?? [], span: location }]
              : [];
          })
        ),
        diagnostics: (result.diagnostics ?? []).flatMap(({ message, severity }) =>
          message !== undefined && severity ? [{ message, severity }] : []
        ),
        backendRef: KREUZBERG_LANGUAGE_PACK_BACKEND
      }
    };
  } catch (error) {
    return {
      ok: false,
      diagnostics: [
        {
          severity: 'error',
          category: 'unsupported_feature',
          message:
            error instanceof Error
              ? error.message
              : `tree-sitter-language-pack could not process ${request.language}.`
        }
      ]
    };
  }
}

export function parseWithLanguagePack(request: ParserRequest): ParseResult<LanguagePackAnalysis> {
  try {
    const root = languagePackRoot(request.language, request.source);
    const hasError = root.hasError();
    const analysis: LanguagePackAnalysis = {
      kind: request.language,
      language: request.language,
      dialect: request.dialect,
      rootType: root.kind(),
      hasError,
      backendRef: KREUZBERG_LANGUAGE_PACK_BACKEND
    };

    if (hasError) {
      return {
        ok: false,
        diagnostics: [
          {
            severity: 'error',
            category: 'parse_error',
            message: `tree-sitter-language-pack reported syntax errors for ${request.language}.`
          }
        ]
      };
    }

    return {
      ok: true,
      diagnostics: [],
      analysis
    };
  } catch (error) {
    return {
      ok: false,
      diagnostics: [
        {
          severity: 'error',
          category: 'unsupported_feature',
          message:
            error instanceof Error
              ? error.message
              : `tree-sitter-language-pack could not parse ${request.language}.`
        }
      ]
    };
  }
}
