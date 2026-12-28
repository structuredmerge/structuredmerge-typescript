/* eslint-disable @typescript-eslint/no-explicit-any */

import { mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { mergeMarkdown } from '../../markdown-merge/src/index';
import { mergeToml } from '../../toml-merge/src/index';
import { mergeRuby } from '../../ruby-merge/src/index';
import {
  commentAttachmentEmpty,
  commentAttachmentFreezeMarker,
  commentAttachmentLayoutGapCount,
  commentAttachmentLeadingRegionLayoutOwned,
  commentAttachmentRegionCount,
  commentAttachmentTrailingRegionLayoutOwned,
  commentRegionEndLine,
  commentRegionFreezeActions,
  commentRegionNormalizedContent,
  commentRegionSignature,
  commentRegionStartLine,
  commentRegionText,
  detectFreezeDirectiveBlocks,
  evaluateProfilePromotion,
  evaluateProfileSelectionRequirement,
  executeGenericConflictHandler,
  freezeDirectiveBlockForLine,
  initialProfilePromotionPolicy,
  layoutGapBlankLineCount,
  layoutGapControllerOwnerId,
  layoutGapEffectiveControllerOwnerId,
  layoutGapFallbackOwnerId,
  layoutGapLineCount,
  mergeDecisionReviewRequired,
  mergeDecisionSourceSummary,
  mergeDecisionSummary,
  promotionProfileJsonKeyedObject,
  promotionProfileRubyGemspecDependencyDeclarations,
  validateLanguageBackendProfile
} from '../src/index';
import type {
  ActiveProfileView,
  AmbiguityMatchingReport,
  BackendGrammarInventory,
  BackendGapConformanceReport,
  BackendParitySuite,
  ConformanceCaseRef,
  ConformanceCaseRun,
  ConformanceCaseExecution,
  ConformanceCaseRequirements,
  ConformanceCaseSelection,
  ConformanceCaseResult,
  ConformanceFamilyPlanContext,
  ConformanceManifest,
  ConformanceManifestPlanningOptions,
  ConformanceManifestReport,
  ConformanceManifestReviewOptions,
  ConformanceManifestReviewState,
  ConformanceManifestReviewStateEnvelope,
  NamedConformanceSuiteReport,
  NamedConformanceSuitePlan,
  NamedConformanceSuiteResults,
  NamedConformanceSuiteReportEnvelope,
  ConformanceOutcome,
  ConformanceSuiteSelector,
  ConformanceSuiteDefinition,
  ConformanceSuitePlan,
  ConformanceSuiteReport,
  ConformanceSuiteSummary,
  DelegatedChildOperation,
  DelegatedChildOutputResolution,
  DelegatedChildSurfaceOutput,
  DiagnosticCategory,
  DiagnosticSeverity,
  DiffDriverSmokeSuite,
  DiscoveredSurface,
  FallbackScopeReport,
  FallbackUsageReport,
  ChangeSet,
  ClassMappingReport,
  CommentAttachment,
  CommentOwnerNode,
  CommentRegion,
  CommentStyleDefinition,
  ConflictCategoryReport,
  ConflictHandlerRegistryReport,
  ConflictMarkerRenderingReport,
  FamilyFeatureProfile,
  FalseTextualConflictSuite,
  FreezeDirectiveBlock,
  FreezeDirectiveDiagnostic,
  FormattingEdgeFixtureSuite,
  FormattingHardGateReport,
  FormattingPreservationConformanceReport,
  FormattingRecommendationGate,
  GitDriverSmokeSuite,
  GenericConflictHandlerExecution,
  GoDSTProviderStackReport,
  GoProviderComparisonReport,
  HostLanguageNativeProviderContracts,
  InconsistencyReport,
  LanguageBackendProfile,
  LanguageProfileHandlerRegistry,
  LayoutGap,
  LocalLineFallbackReport,
  MatchingDebugArtifacts,
  MergeDecisionRecord,
  MergeIR,
  MergeIRComparisonReport,
  MoveDetectionMatchingReport,
  PairwiseMatching,
  PCS,
  PerformanceGuardrails,
  ProfileConformanceReport,
  ProfileDebugOutput,
  ProfilePromotionEvaluation,
  ProfilePromotionPolicy,
  ProfilePromotionReport,
  ProfileSelectionDecision,
  ProfileSelectionRequirement,
  ProfileValidationDiagnostic,
  RawMerge,
  RenameAwareMatchingReport,
  RenderPlanReport,
  RenderSafetyReport,
  RenderVerificationReport,
  SecondaryFormattingMetricsReport,
  SignatureMatchingParent,
  SignatureMatchingReport,
  SourceTextNormalizedMatchingReport,
  StructuralMatchingReport,
  TieBreakMatchingReport,
  TokenSpanPreservationMetricsReport,
  StructuredEditStructureProfile,
  StructuredEditSelectionProfile,
  StructuredEditTargetSelection,
  StructuredEditMatchProfile,
  StructuredEditTargetMatch,
  StructuredEditOperationProfile,
  StructuredEditDestinationProfile,
  StructuredEditRequest,
  StructuredEditRequestEnvelope,
  StructuredEditResult,
  StructuredEditApplication,
  StructuredEditApplicationEnvelope,
  StructuredEditBatchReportEnvelope,
  StructuredEditBatchReport,
  StructuredEditBatchRequest,
  StructuredEditProviderBatchExecutionDispatch,
  StructuredEditProviderBatchExecutionDispatchEnvelope,
  StructuredEditProviderBatchExecutionRequest,
  StructuredEditProviderBatchExecutionRequestEnvelope,
  StructuredEditProviderBatchExecutionReport,
  StructuredEditProviderBatchExecutionReportEnvelope,
  StructuredEditProviderExecutionApplication,
  StructuredEditProviderExecutionApplicationEnvelope,
  StructuredEditProviderExecutionDispatch,
  StructuredEditProviderExecutionDispatchEnvelope,
  StructuredEditProviderExecutionOutcome,
  StructuredEditProviderExecutionOutcomeEnvelope,
  StructuredEditProviderBatchExecutionOutcome,
  StructuredEditProviderBatchExecutionOutcomeEnvelope,
  StructuredEditProviderExecutionProvenance,
  StructuredEditProviderExecutionProvenanceEnvelope,
  StructuredEditProviderBatchExecutionProvenance,
  StructuredEditProviderBatchExecutionProvenanceEnvelope,
  StructuredEditProviderExecutionReplayBundle,
  StructuredEditProviderExecutionReplayBundleEnvelope,
  StructuredEditProviderBatchExecutionReplayBundle,
  StructuredEditProviderBatchExecutionReplayBundleEnvelope,
  StructuredEditProviderExecutorProfile,
  StructuredEditProviderExecutorProfileEnvelope,
  StructuredEditProviderExecutorRegistry,
  StructuredEditProviderExecutorRegistryEnvelope,
  StructuredEditProviderExecutorSelectionPolicy,
  StructuredEditProviderExecutorSelectionPolicyEnvelope,
  StructuredEditProviderExecutorResolution,
  StructuredEditProviderExecutorResolutionEnvelope,
  StructuredEditProviderExecutionRequest,
  StructuredEditProviderExecutionRequestEnvelope,
  StructuredEditProviderExecutionPlan,
  StructuredEditProviderExecutionPlanEnvelope,
  StructuredEditProviderExecutionHandoff,
  StructuredEditProviderExecutionHandoffEnvelope,
  StructuredEditProviderExecutionInvocation,
  StructuredEditProviderExecutionInvocationEnvelope,
  StructuredEditProviderExecutionRunResult,
  StructuredEditProviderExecutionRunResultEnvelope,
  StructuredEditProviderExecutionReceipt,
  StructuredEditProviderExecutionReceiptEnvelope,
  StructuredEditProviderExecutionReceiptReplayRequest,
  StructuredEditProviderExecutionReceiptReplayRequestEnvelope,
  StructuredEditProviderExecutionReceiptReplayApplication,
  StructuredEditProviderExecutionReceiptReplayApplicationEnvelope,
  StructuredEditProviderExecutionReceiptReplaySession,
  StructuredEditProviderExecutionReceiptReplaySessionEnvelope,
  StructuredEditProviderExecutionReceiptReplayWorkflow,
  StructuredEditProviderExecutionReceiptReplayWorkflowApplyRequestEnvelope,
  StructuredEditProviderExecutionReceiptReplayWorkflowReviewRequestEnvelope,
  StructuredEditProviderExecutionReceiptReplayWorkflowReviewRequest,
  StructuredEditProviderExecutionReceiptReplayWorkflowApplyRequest,
  StructuredEditProviderExecutionReceiptReplayWorkflowApplySession,
  StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecision,
  StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionAuditRecord,
  StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlement,
  StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmation,
  StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReport,
  StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope,
  StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope,
  StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcome,
  StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope,
  StructuredEditProviderExecutionReceiptReplayWorkflowApplyResult,
  StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionEnvelope,
  StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope,
  StructuredEditProviderExecutionReceiptReplayWorkflowApplyResultEnvelope,
  StructuredEditProviderExecutionReceiptReplayWorkflowApplySessionEnvelope,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplySession,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResult,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecision,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReport,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmation,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcome,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlement,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplySessionEnvelope,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResultEnvelope,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionEnvelope,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyRequest,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyRequestEnvelope,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowReviewRequest,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowReviewRequestEnvelope,
  StructuredEditProviderExecutionReceiptReplayWorkflowResult,
  StructuredEditProviderExecutionReceiptReplayWorkflowResultEnvelope,
  StructuredEditProviderExecutionReceiptReplayWorkflowEnvelope,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowResult,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowResultEnvelope,
  StructuredEditProviderBatchExecutionReceiptReplayRequest,
  StructuredEditProviderBatchExecutionReceiptReplayRequestEnvelope,
  StructuredEditProviderBatchExecutionReceiptReplayApplication,
  StructuredEditProviderBatchExecutionReceiptReplayApplicationEnvelope,
  StructuredEditProviderBatchExecutionReceiptReplaySession,
  StructuredEditProviderBatchExecutionReceiptReplaySessionEnvelope,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflow,
  StructuredEditProviderBatchExecutionReceiptReplayWorkflowEnvelope,
  StructuredEditProviderBatchExecutionReceipt,
  StructuredEditProviderBatchExecutionReceiptEnvelope,
  StructuredEditProviderBatchExecutionRunResult,
  StructuredEditProviderBatchExecutionRunResultEnvelope,
  StructuredEditProviderBatchExecutionInvocation,
  StructuredEditProviderBatchExecutionInvocationEnvelope,
  StructuredEditProviderBatchExecutionHandoff,
  StructuredEditProviderBatchExecutionHandoffEnvelope,
  StructuredEditProviderBatchExecutionPlan,
  StructuredEditProviderBatchExecutionPlanEnvelope,
  StructuredEditCrisprExampleParityReport,
  StructuredEditKettleJemPrimitiveGapReport,
  StructuredEditExecutionReport,
  StructuredEditExecutionReportEnvelope,
  PolicyReference,
  PolicySurface,
  Diagnostic,
  ProjectedChildReviewCase,
  ProjectedChildReviewGroup,
  ProjectedChildReviewGroupProgress,
  ReviewDecision,
  ReviewActionOffer,
  ReviewHostHints,
  ReviewedNestedExecution,
  ReviewedNestedExecutionEnvelope,
  ReviewReplayBundleEnvelope,
  ReviewReplayContext,
  ReviewDiagnosticReason,
  ReviewTransportImportError,
  StructuredEditTransportImportError,
  ReviewRequest,
  MergeResult,
  MergeEngine,
  NativeProviderMetadataReport,
  NativeProviderProvingGroundReport,
  ProviderRichnessProjection,
  TemplateTokenConfig,
  TemplateExecutionPlanEntry,
  TemplateDirectoryApplyReport,
  TemplateDirectoryPlanReport,
  SurfaceOwnerRef,
  SurfaceSpan,
  TemplateTreeRunReport,
  TemplateTreeRunResult
} from '../src/index';
import {
  REVIEW_TRANSPORT_VERSION,
  STRUCTURED_EDIT_TRANSPORT_VERSION,
  applyTemplateExecution,
  conformanceManifestReplayContext,
  conformanceManifestReviewStateEnvelope,
  conformanceManifestReviewRequestIds,
  conformanceReviewHostHints,
  delegatedChildApplyPlan,
  executeReviewReplayBundleReviewedNestedExecutions,
  executeReviewReplayBundleEnvelopeReviewedNestedExecutions,
  executeReviewStateReviewedNestedExecutions,
  executeReviewStateEnvelopeReviewedNestedExecutions,
  resolveDelegatedChildOutputs,
  groupProjectedChildReviewCases,
  projectedChildGroupReviewRequest,
  reviewProjectedChildGroups,
  reviewRequestIdForProjectedChildGroup,
  selectProjectedChildReviewGroupsAcceptedForApply,
  selectProjectedChildReviewGroupsReadyForApply,
  structuredEditApplicationEnvelope,
  structuredEditRequestEnvelope,
  structuredEditBatchReportEnvelope,
  structuredEditProviderBatchExecutionDispatchEnvelope,
  structuredEditProviderBatchExecutionRequestEnvelope,
  structuredEditProviderBatchExecutionReportEnvelope,
  structuredEditProviderExecutionApplicationEnvelope,
  structuredEditProviderExecutionDispatchEnvelope,
  structuredEditProviderExecutionOutcomeEnvelope,
  structuredEditProviderBatchExecutionOutcomeEnvelope,
  structuredEditProviderExecutionProvenanceEnvelope,
  structuredEditProviderBatchExecutionProvenanceEnvelope,
  structuredEditProviderExecutionReplayBundleEnvelope,
  structuredEditProviderBatchExecutionReplayBundleEnvelope,
  structuredEditProviderExecutorProfileEnvelope,
  structuredEditProviderExecutorRegistryEnvelope,
  structuredEditProviderExecutorSelectionPolicyEnvelope,
  structuredEditProviderExecutorResolutionEnvelope,
  structuredEditProviderExecutionRequestEnvelope,
  structuredEditProviderExecutionPlanEnvelope,
  structuredEditProviderExecutionHandoffEnvelope,
  structuredEditProviderExecutionInvocationEnvelope,
  structuredEditProviderExecutionRunResultEnvelope,
  structuredEditProviderExecutionReceiptEnvelope,
  structuredEditProviderExecutionReceiptReplayRequestEnvelope,
  structuredEditProviderExecutionReceiptReplayApplicationEnvelope,
  structuredEditProviderExecutionReceiptReplaySessionEnvelope,
  structuredEditProviderExecutionReceiptReplayWorkflowEnvelope,
  structuredEditProviderExecutionReceiptReplayWorkflowApplySessionEnvelope,
  structuredEditProviderExecutionReceiptReplayWorkflowApplyRequestEnvelope,
  structuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionEnvelope,
  structuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope,
  structuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope,
  structuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope,
  structuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope,
  structuredEditProviderExecutionReceiptReplayWorkflowApplyResultEnvelope,
  structuredEditProviderBatchExecutionReceiptReplayWorkflowApplySessionEnvelope,
  structuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResultEnvelope,
  structuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionEnvelope,
  structuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope,
  structuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope,
  structuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope,
  structuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope,
  structuredEditProviderBatchExecutionReceiptReplayWorkflowApplyRequestEnvelope,
  structuredEditProviderExecutionReceiptReplayWorkflowReviewRequestEnvelope,
  structuredEditProviderBatchExecutionReceiptReplayWorkflowReviewRequestEnvelope,
  structuredEditProviderExecutionReceiptReplayWorkflowResultEnvelope,
  structuredEditProviderBatchExecutionReceiptReplayWorkflowResultEnvelope,
  structuredEditProviderBatchExecutionReceiptReplayRequestEnvelope,
  structuredEditProviderBatchExecutionReceiptReplayApplicationEnvelope,
  structuredEditProviderBatchExecutionReceiptReplaySessionEnvelope,
  structuredEditProviderBatchExecutionReceiptReplayWorkflowEnvelope,
  structuredEditProviderBatchExecutionReceiptEnvelope,
  structuredEditProviderBatchExecutionRunResultEnvelope,
  structuredEditProviderBatchExecutionInvocationEnvelope,
  structuredEditProviderBatchExecutionHandoffEnvelope,
  structuredEditProviderBatchExecutionPlanEnvelope,
  structuredEditExecutionReportEnvelope,
  summarizeProjectedChildReviewGroupProgress,
  conformanceFamilyFeatureProfilePath,
  conformanceFixturePath,
  normalizeTemplateSourcePath,
  classifyTemplateTargetPath,
  resolveTemplateDestinationPath,
  templateTokenKeys,
  prepareTemplateEntries,
  planTemplateExecution,
  planTemplateTreeExecution,
  previewTemplateExecution,
  reportTemplateTreeRun,
  reportTemplateDirectoryApply,
  reportTemplateDirectoryPlan,
  reportTemplateDirectoryRunner,
  runTemplateTreeExecution,
  runTemplateTreeExecutionFromDirectories,
  planTemplateTreeExecutionFromDirectories,
  selectTemplateStrategy,
  planTemplateEntries,
  enrichTemplatePlanEntries,
  enrichTemplatePlanEntriesWithTokenState,
  evaluateTemplateTreeConvergence,
  applyTemplateTreeExecutionToDirectory,
  writeRelativeFileTree as writeRelativeFileTreeFromLibrary,
  readRelativeFileTree as readRelativeFileTreeFromLibrary,
  conformanceSuiteDefinition,
  conformanceSuiteSelectors,
  defaultConformanceFamilyContext,
  mergeEngineEnvironmentVariable,
  mergeEngineFromEnvironment,
  normalizeMergeEngine,
  evaluateMergeIRChangeSets,
  planConformanceSuite,
  planNamedConformanceSuiteEntry,
  planNamedConformanceSuitesWithDiagnostics,
  planNamedConformanceSuites,
  planNamedConformanceSuite,
  reportConformanceManifest,
  reportNamedConformanceSuiteEnvelope,
  reportNamedConformanceSuiteManifest,
  reportNamedConformanceSuiteEntry,
  reportNamedConformanceSuite,
  reportPlannedNamedConformanceSuites,
  reportPlannedConformanceSuite,
  reportConformanceSuite,
  reviewConformanceFamilyContext,
  reviewConformanceManifest,
  reviewAndExecuteConformanceManifestWithReplayBundleEnvelope,
  reviewConformanceManifestWithReplayBundleEnvelope,
  importConformanceManifestReviewStateEnvelope,
  importReviewedNestedExecutionEnvelope,
  importReviewReplayBundleEnvelope,
  importStructuredEditApplicationEnvelope,
  importStructuredEditRequestEnvelope,
  importStructuredEditBatchReportEnvelope,
  importStructuredEditProviderBatchExecutionDispatchEnvelope,
  importStructuredEditProviderBatchExecutionRequestEnvelope,
  importStructuredEditProviderBatchExecutionReportEnvelope,
  importStructuredEditProviderExecutionApplicationEnvelope,
  importStructuredEditProviderExecutionDispatchEnvelope,
  importStructuredEditProviderExecutionOutcomeEnvelope,
  importStructuredEditProviderBatchExecutionOutcomeEnvelope,
  importStructuredEditProviderExecutionProvenanceEnvelope,
  importStructuredEditProviderBatchExecutionProvenanceEnvelope,
  importStructuredEditProviderExecutionReplayBundleEnvelope,
  importStructuredEditProviderBatchExecutionReplayBundleEnvelope,
  importStructuredEditProviderExecutorProfileEnvelope,
  importStructuredEditProviderExecutorRegistryEnvelope,
  importStructuredEditProviderExecutorSelectionPolicyEnvelope,
  importStructuredEditProviderExecutorResolutionEnvelope,
  importStructuredEditProviderExecutionRequestEnvelope,
  importStructuredEditProviderExecutionPlanEnvelope,
  importStructuredEditProviderExecutionHandoffEnvelope,
  importStructuredEditProviderExecutionInvocationEnvelope,
  importStructuredEditProviderExecutionRunResultEnvelope,
  importStructuredEditProviderExecutionReceiptEnvelope,
  importStructuredEditProviderExecutionReceiptReplayRequestEnvelope,
  importStructuredEditProviderExecutionReceiptReplayApplicationEnvelope,
  importStructuredEditProviderExecutionReceiptReplaySessionEnvelope,
  importStructuredEditProviderExecutionReceiptReplayWorkflowEnvelope,
  importStructuredEditProviderExecutionReceiptReplayWorkflowApplySessionEnvelope,
  importStructuredEditProviderExecutionReceiptReplayWorkflowApplyRequestEnvelope,
  importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionEnvelope,
  importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope,
  importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope,
  importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope,
  importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope,
  importStructuredEditProviderExecutionReceiptReplayWorkflowApplyResultEnvelope,
  importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplySessionEnvelope,
  importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResultEnvelope,
  importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionEnvelope,
  importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope,
  importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope,
  importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope,
  importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope,
  importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyRequestEnvelope,
  importStructuredEditProviderExecutionReceiptReplayWorkflowReviewRequestEnvelope,
  importStructuredEditProviderBatchExecutionReceiptReplayWorkflowReviewRequestEnvelope,
  importStructuredEditProviderExecutionReceiptReplayWorkflowResultEnvelope,
  importStructuredEditProviderBatchExecutionReceiptReplayWorkflowResultEnvelope,
  importStructuredEditProviderBatchExecutionReceiptReplayRequestEnvelope,
  importStructuredEditProviderBatchExecutionReceiptReplayApplicationEnvelope,
  importStructuredEditProviderBatchExecutionReceiptReplaySessionEnvelope,
  importStructuredEditProviderBatchExecutionReceiptReplayWorkflowEnvelope,
  importStructuredEditProviderBatchExecutionReceiptEnvelope,
  importStructuredEditProviderBatchExecutionRunResultEnvelope,
  importStructuredEditProviderBatchExecutionInvocationEnvelope,
  importStructuredEditProviderBatchExecutionHandoffEnvelope,
  importStructuredEditProviderBatchExecutionPlanEnvelope,
  importStructuredEditExecutionReportEnvelope,
  profileSelectionRequirementFromRequestEnvelope,
  reviewReplayBundleInputs,
  reviewReplayBundleEnvelope,
  reviewedNestedExecution,
  reviewedNestedExecutionEnvelope,
  reviewReplayContextCompatible,
  reviewRequestIdForFamilyContext,
  runConformanceCase,
  runNamedConformanceSuiteEntry,
  runNamedConformanceSuite,
  runPlannedNamedConformanceSuites,
  runPlannedConformanceSuite,
  runConformanceSuite,
  resolveConformanceFamilyContext,
  selectConformanceCase,
  summarizeNamedConformanceSuiteReports,
  summarizeConformanceResults
} from '../src/index';

// parity anchors:
// diagnosticsFixturePath('mini_template_tree_plan')
// diagnosticsFixturePath('mini_template_tree_preview')
// diagnosticsFixturePath('mini_template_tree_apply')
// diagnosticsFixturePath('mini_template_tree_convergence')
// diagnosticsFixturePath('mini_template_tree_run')
// diagnosticsFixturePath('mini_template_tree_run_report')
// diagnosticsFixturePath('mini_template_tree_family_merge_callback')
// diagnosticsFixturePath('mini_template_tree_multi_family_merge_callback')
// diagnosticsFixturePath('mini_template_tree_multi_family_run_report')
// diagnosticsFixturePath('mini_template_tree_directory_run_report')
// diagnosticsFixturePath('mini_template_tree_directory_apply_convergence')
// diagnosticsFixturePath('mini_template_tree_directory_apply_report')
// diagnosticsFixturePath('mini_template_tree_directory_plan_report')
// diagnosticsFixturePath('mini_template_tree_directory_runner_report')
// diagnosticsFixturePath('review_replay_bundle_envelope_reviewed_nested_execution_application')
// diagnosticsFixturePath('review_replay_bundle_envelope_reviewed_nested_manifest_application')

interface DiagnosticFixture {
  severities: DiagnosticSeverity[];
  categories: DiagnosticCategory[];
  diagnostics: DiagnosticFixtureEntry[];
}

interface PolicyFixture {
  surfaces: PolicySurface[];
  policies: PolicyReference[];
}

interface PolicyReportingFixture {
  merge_policies: PolicyReference[];
}

interface FamilyFeatureProfileFixture {
  feature_profile: {
    family: string;
    supported_dialects: string[];
    supported_policies: PolicyReference[];
  };
}

interface LanguageBackendProfileSchemaFixture {
  profile: LanguageBackendProfile;
  expected: {
    profile_id: string;
    family: string;
    default_backend: string;
    primary_language_attribute: string;
    first_signature: string;
    first_commutative_parent: string;
  };
}

interface ProfileValidationFixture {
  structural_profile: LanguageBackendProfile;
  backend_metadata: BackendGrammarInventory;
  partial_backend_metadata: BackendGrammarInventory;
  unknown_selector_profile: LanguageBackendProfile;
  expected: {
    structural_errors: string[];
    exhaustive_backend_errors: string[];
    partial_backend_warnings: string[];
  };
}

interface ActiveProfileReportingFixture {
  active_profile: ActiveProfileView;
  conformance_report: ProfileConformanceReport;
  debug_output: ProfileDebugOutput;
  expected: {
    profile_id: string;
    family: string;
    backend: string;
    parser: string;
    signature_count: number;
    validation_ok: boolean;
    debug_mode: string;
  };
}

interface ProfilePromotionReportFixture {
  report: ProfilePromotionReport;
  blocked_report: ProfilePromotionReport;
  expected: {
    profile_id: string;
    recommended_status: string;
    blocked_status: string;
    hard_gate_count: number;
    required_fixture_count: number;
    formatting_threshold: number;
    blocking_reason_count: number;
  };
}

interface ProfilePromotionPolicyFixture {
  policy: ProfilePromotionPolicy;
  expected: {
    policy_id: string;
    profile_count: number;
    global_hard_gate_count: number;
    recommended_eligible_count: number;
    default_eligible_count: number;
    source_subprofile_count: number;
    json_requires_cross_implementation_parity: boolean;
    ruby_requires_backend_parity: boolean;
    formatting_threshold: number;
  };
}

interface ProfilePromotionEvaluationFixture {
  policy: ProfilePromotionPolicy;
  recommended_report: ProfilePromotionReport;
  blocked_report: ProfilePromotionReport;
  expected: {
    recommended_status: string;
    recommended_blocking_reason_count: number;
    blocked_status: string;
    blocked_blocking_reason_count: number;
    first_blocking_reason: string;
    unknown_profile_status: string;
  };
}

interface ProfileSelectionEnforcementFixture {
  active_profile: ActiveProfileView;
  available_evaluation: ProfilePromotionEvaluation;
  recommended_evaluation: ProfilePromotionEvaluation;
  advisory_requirement: ProfileSelectionRequirement;
  required_requirement: ProfileSelectionRequirement;
  satisfied_requirement: ProfileSelectionRequirement;
  expected: {
    advisory_allowed: boolean;
    advisory_satisfied: boolean;
    advisory_enforced: boolean;
    advisory_rejection_code: string;
    required_allowed: boolean;
    required_satisfied: boolean;
    required_enforced: boolean;
    required_rejection_code: string;
    required_first_blocking_reason: string;
    satisfied_allowed: boolean;
    satisfied_satisfied: boolean;
    satisfied_enforced: boolean;
    satisfied_rejection_code: string;
  };
}

function sortedProfileValidationMessages(
  diagnostics: readonly ProfileValidationDiagnostic[]
): string[] {
  return diagnostics.map((diagnostic) => diagnostic.message).sort();
}

interface TemplateSourcePathMappingFixture {
  cases: Array<{
    template_source_path: string;
    expected_destination_path: string;
  }>;
}

interface TemplateTargetClassificationFixture {
  cases: Array<{
    destination_path: string;
    expected: {
      destination_path: string;
      file_type: string;
      family: string;
      dialect: string;
    };
  }>;
}

interface TemplateDestinationMappingFixture {
  cases: Array<{
    logical_destination_path: string;
    context: {
      project_name?: string;
    };
    expected_destination_path: string | null;
  }>;
}

interface TemplateStrategySelectionFixture {
  cases: Array<{
    destination_path: string;
    default_strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
    overrides: Array<{
      path: string;
      strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
    }>;
    expected_strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
  }>;
}

interface TemplateTokenKeysFixture {
  cases: Array<{
    content: string;
    config?: {
      pre: string;
      post: string;
      separators: string[];
      min_segments: number;
      max_segments?: number;
      segment_pattern: string;
    };
    expected_token_keys: string[];
  }>;
}

interface TemplateEntryPlanFixture {
  template_source_paths: string[];
  context: {
    project_name?: string;
  };
  default_strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
  overrides: Array<{
    path: string;
    strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
  }>;
  expected_entries: Array<{
    template_source_path: string;
    logical_destination_path: string;
    destination_path: string | null;
    classification: {
      destination_path: string;
      file_type: string;
      family: string;
      dialect: string;
    };
    strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
    action: 'omit' | 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
  }>;
}

interface TemplateEntryPlanStateFixture {
  planned_entries: TemplateEntryPlanFixture['expected_entries'];
  existing_destination_paths: string[];
  expected_entries: Array<
    TemplateEntryPlanFixture['expected_entries'][number] & {
      destination_exists: boolean;
      write_action: 'omit' | 'keep' | 'create' | 'update';
    }
  >;
}

interface TemplateEntryTokenStateFixture {
  planned_entries: Array<
    TemplateEntryPlanFixture['expected_entries'][number] & {
      destination_exists: boolean;
      write_action: 'omit' | 'keep' | 'create' | 'update';
    }
  >;
  template_contents: Record<string, string>;
  replacements: Record<string, string>;
  expected_entries: Array<
    TemplateEntryPlanFixture['expected_entries'][number] & {
      destination_exists: boolean;
      write_action: 'omit' | 'keep' | 'create' | 'update';
      token_keys: string[];
      unresolved_token_keys: string[];
      token_resolution_required: boolean;
      blocked: boolean;
      block_reason: 'unresolved_tokens' | null;
    }
  >;
}

interface TemplateEntryPreparedContentFixture {
  planned_entries: TemplateEntryTokenStateFixture['expected_entries'];
  template_contents: Record<string, string>;
  replacements: Record<string, string>;
  expected_entries: Array<
    TemplateEntryTokenStateFixture['expected_entries'][number] & {
      template_content: string;
      prepared_template_content: string | null;
      preparation_action: 'blocked' | 'resolve_tokens' | 'pass_through';
    }
  >;
}

interface TemplateExecutionPlanFixture {
  prepared_entries: TemplateEntryPreparedContentFixture['expected_entries'];
  destination_contents: Record<string, string>;
  expected_entries: Array<
    TemplateEntryPreparedContentFixture['expected_entries'][number] & {
      execution_action:
        | 'blocked'
        | 'omit'
        | 'keep'
        | 'raw_copy'
        | 'write_prepared_content'
        | 'merge_prepared_content';
      ready: boolean;
      destination_content: string | null;
    }
  >;
}

interface MiniTemplateTreePlanFixture {
  context: {
    project_name?: string;
  };
  default_strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
  overrides: Array<{
    path: string;
    strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
  }>;
  replacements: Record<string, string>;
  expected_entries: TemplateExecutionPlanFixture['expected_entries'];
}

interface MiniTemplateTreePreviewFixture {
  expected_preview: {
    result_files: Record<string, string>;
    created_paths: string[];
    updated_paths: string[];
    kept_paths: string[];
    blocked_paths: string[];
    omitted_paths: string[];
  };
}

interface MiniTemplateTreeApplyFixture {
  merge_results: Record<
    string,
    {
      ok: boolean;
      diagnostics: Array<{
        severity: DiagnosticSeverity;
        category: DiagnosticCategory;
        message: string;
        path?: string;
      }>;
      output: string | null;
      policies: PolicyReference[];
    }
  >;
  expected_result: {
    result_files: Record<string, string>;
    created_paths: string[];
    updated_paths: string[];
    kept_paths: string[];
    blocked_paths: string[];
    omitted_paths: string[];
    diagnostics: Array<{
      severity: DiagnosticSeverity;
      category: DiagnosticCategory;
      message: string;
      path?: string;
    }>;
  };
}

interface MiniTemplateTreeConvergenceFixture {
  replacements: Record<string, string>;
  expected: {
    converged: boolean;
    pending_paths: string[];
  };
}

interface MiniTemplateTreeRunFixture {
  merge_results: MiniTemplateTreeApplyFixture['merge_results'];
  expected: {
    execution_plan: MiniTemplateTreePlanFixture['expected_entries'];
    apply_result: MiniTemplateTreeApplyFixture['expected_result'];
  };
}

interface MiniTemplateTreeRunReportFixture {
  context: {
    project_name?: string;
  };
  default_strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
  overrides: Array<{
    path: string;
    strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
  }>;
  replacements: Record<string, string>;
  expected: {
    entries: Array<{
      template_source_path: string;
      logical_destination_path: string;
      destination_path: string | null;
      execution_action: TemplateExecutionPlanFixture['expected_entries'][number]['execution_action'];
      status: 'created' | 'updated' | 'kept' | 'blocked' | 'omitted';
    }>;
    summary: {
      created: number;
      updated: number;
      kept: number;
      blocked: number;
      omitted: number;
    };
  };
}

interface MiniTemplateTreeFamilyMergeCallbackFixture {
  context: {
    project_name?: string;
  };
  default_strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
  overrides: Array<{
    path: string;
    strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
  }>;
  replacements: Record<string, string>;
  expected: {
    execution_plan: MiniTemplateTreePlanFixture['expected_entries'];
    apply_result: MiniTemplateTreeApplyFixture['expected_result'];
  };
}

type MiniTemplateTreeMultiFamilyMergeCallbackFixture = MiniTemplateTreeFamilyMergeCallbackFixture;

interface MiniTemplateTreeMultiFamilyRunReportFixture extends MiniTemplateTreeRunReportFixture {
  context: {
    project_name?: string;
  };
  default_strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
  overrides: Array<{
    path: string;
    strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
  }>;
  replacements: Record<string, string>;
}

interface MiniTemplateTreeDirectoryApplyConvergenceFixture {
  context: Record<string, string>;
  default_strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
  overrides: Array<{
    path: string;
    strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
  }>;
  replacements: Record<string, string>;
  expected_destination_files: Record<string, string>;
  expected_first_report: MiniTemplateTreeRunReportFixture['expected'];
  expected_second_report: MiniTemplateTreeRunReportFixture['expected'];
}

interface MiniTemplateTreeDirectoryApplyReportFixture {
  context: Record<string, string>;
  default_strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
  overrides: Array<{
    path: string;
    strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
  }>;
  replacements: Record<string, string>;
  expected_first_report: {
    entries: Array<{
      template_source_path: string;
      logical_destination_path: string;
      destination_path: string | null;
      execution_action: string;
      status: string;
      written: boolean;
    }>;
    summary: TemplateDirectoryApplyReport['summary'];
  };
  expected_second_report: {
    entries: Array<{
      template_source_path: string;
      logical_destination_path: string;
      destination_path: string | null;
      execution_action: string;
      status: string;
      written: boolean;
    }>;
    summary: TemplateDirectoryApplyReport['summary'];
  };
}

interface MiniTemplateTreeDirectoryPlanReportFixture {
  context: Record<string, string>;
  default_strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
  overrides: Array<{
    path: string;
    strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
  }>;
  replacements: Record<string, string>;
  expected: {
    entries: Array<{
      template_source_path: string;
      logical_destination_path: string;
      destination_path: string | null;
      execution_action: string;
      write_action: string;
      status: string;
      previewable: boolean;
    }>;
    summary: TemplateDirectoryPlanReport['summary'];
  };
}

interface MiniTemplateTreeDirectoryRunnerReportFixture {
  dry_run: {
    context: Record<string, string>;
    default_strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
    overrides: Array<{
      path: string;
      strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
    }>;
    replacements: Record<string, string>;
    expected: {
      plan_report: MiniTemplateTreeDirectoryPlanReportFixture['expected'];
      preview: {
        result_files: Record<string, string>;
        created_paths: string[];
        updated_paths: string[];
        kept_paths: string[];
        blocked_paths: string[];
        omitted_paths: string[];
      };
      run_report: null;
      apply_report: null;
    };
  };
  apply_run: {
    context: Record<string, string>;
    default_strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
    overrides: Array<{
      path: string;
      strategy: 'merge' | 'accept_template' | 'keep_destination' | 'raw_copy';
    }>;
    replacements: Record<string, string>;
    expected: {
      plan_report: MiniTemplateTreeDirectoryPlanReportFixture['expected'];
      preview: {
        result_files: Record<string, string>;
        created_paths: string[];
        updated_paths: string[];
        kept_paths: string[];
        blocked_paths: string[];
        omitted_paths: string[];
      };
      run_report: MiniTemplateTreeRunReportFixture['expected'];
      apply_report: MiniTemplateTreeDirectoryApplyReportFixture['expected_first_report'];
    };
  };
}

function readRelativeFileTree(rootPath: string): Record<string, string> {
  const files: Record<string, string> = {};
  const walk = (currentPath: string, prefix = ''): void => {
    for (const entry of readdirSync(currentPath, { withFileTypes: true })) {
      const relativePath = prefix ? `${prefix}/${entry.name}` : entry.name;
      const absolutePath = path.join(currentPath, entry.name);
      if (entry.isDirectory()) {
        walk(absolutePath, relativePath);
      } else {
        files[relativePath] = readFileSync(absolutePath, 'utf8');
      }
    }
  };

  walk(rootPath);
  return files;
}

function repoTempDir(): string {
  const root = path.join(__dirname, '..', '..', '..', 'tmp');
  mkdirSync(root, { recursive: true });
  const dir = path.join(root, `ast-merge-${Date.now()}-${Math.random().toString(16).slice(2)}`);
  mkdirSync(dir, { recursive: true });
  return dir;
}

function multiFamilyMergeCallback(entry: TemplateExecutionPlanEntry): MergeResult<string> {
  switch (entry.classification.family) {
    case 'markdown':
      return mergeMarkdown(entry.preparedTemplateContent!, entry.destinationContent!, 'markdown');
    case 'toml':
      return mergeToml(entry.preparedTemplateContent!, entry.destinationContent!, 'toml');
    case 'ruby':
      return mergeRuby(entry.preparedTemplateContent!, entry.destinationContent!, 'ruby');
    default:
      return {
        ok: false,
        diagnostics: [
          {
            severity: 'error' as const,
            category: 'configuration_error' as const,
            message: `missing family merge adapter for ${entry.classification.family}`
          }
        ],
        policies: []
      };
  }
}

interface DelegatedChildApplyPlanFixture {
  family: string;
  review_state: {
    requests: ProjectedChildGroupReviewRequestFixture['expected_request'][];
    accepted_groups: ProjectedChildReviewGroupsFixture['expected_groups'];
    applied_decisions: ReviewDecisionFixture[];
    diagnostics: DiagnosticFixtureEntry[];
  };
  expected_plan: {
    entries: Array<{
      request_id: string;
      family: string;
      delegated_group: ProjectedChildReviewGroupsFixture['expected_groups'][number];
      decision: ReviewDecisionFixture;
    }>;
  };
}

interface DelegatedChildNestedOutputResolutionFixture {
  default_family: string;
  request_id_prefix: string;
  operations: DelegatedChildOperationFixture['operation'][];
  nested_outputs: Array<{
    surface_address: string;
    output: string;
  }>;
  expected: {
    ok: boolean;
    diagnostics: DiagnosticFixtureEntry[];
    apply_plan?: DelegatedChildApplyPlanFixture['expected_plan'];
    applied_children?: Array<{
      operation_id: string;
      output: string;
    }>;
  };
}

interface ReviewDecisionFixture {
  request_id: string;
  action: ReviewDecision['action'];
  context?: {
    family_profile: NamedSuiteReportFixture['family_profile'];
    feature_profile?: {
      backend: string;
      supports_dialects: boolean;
      supported_policies: PolicyReference[];
    };
  };
}

interface DiagnosticFixtureEntry {
  severity: DiagnosticSeverity;
  category: DiagnosticCategory;
  message: string;
  path?: string;
  review?: {
    request_id?: string;
    action?: ReviewDecision['action'];
    reason?: ReviewDiagnosticReason;
    payload_kind?: 'conformance_family_context';
    expected_family?: string;
    provided_family?: string;
  };
}

interface ConformanceRunnerFixture {
  case_ref: ConformanceCaseRef;
  result: {
    ref: ConformanceCaseRef;
    outcome: ConformanceOutcome;
    messages: string[];
  };
}

interface ConformanceSummaryFixture {
  results: ConformanceCaseResult[];
  summary: ConformanceSuiteSummary;
}

interface SurfaceOwnershipFixture {
  surface: {
    surface_kind: string;
    declared_language?: string;
    effective_language: string;
    address: string;
    parent_address?: string;
    span?: {
      start_line: number;
      end_line: number;
    };
    owner: {
      kind: 'structural_owner' | 'owned_region' | 'parent_surface';
      address: string;
    };
    reconstruction_strategy: string;
    metadata?: Record<string, unknown>;
  };
}

interface DelegatedChildOperationFixture {
  operation: {
    operation_id: string;
    parent_operation_id: string;
    requested_strategy: 'delegate_child_surface';
    language_chain: string[];
    surface: SurfaceOwnershipFixture['surface'];
  };
}

interface StructuredEditStructureProfileFixture {
  cases: Array<{
    label: string;
    profile: {
      owner_scope: string;
      owner_selector: string;
      owner_selector_family?: string;
      known_owner_selector: boolean;
      supported_comment_regions: string[];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditSelectionProfileFixture {
  cases: Array<{
    label: string;
    profile: {
      owner_scope: string;
      owner_selector: string;
      owner_selector_family?: string;
      selector_kind: string;
      selection_intent: string;
      selection_intent_family?: string;
      known_selection_intent: boolean;
      comment_region?: string | null;
      include_trailing_gap: boolean;
      comment_anchored: boolean;
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditMatchProfileFixture {
  cases: Array<{
    label: string;
    profile: {
      start_boundary: string;
      start_boundary_family?: string;
      known_start_boundary: boolean;
      end_boundary: string;
      end_boundary_family?: string;
      known_end_boundary: boolean;
      payload_kind: string;
      payload_family?: string;
      known_payload_kind: boolean;
      comment_anchored: boolean;
      trailing_gap_extended: boolean;
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditOperationProfileFixture {
  cases: Array<{
    label: string;
    profile: {
      operation_kind: string;
      operation_family?: string;
      known_operation_kind: boolean;
      source_requirement: string;
      destination_requirement: string;
      replacement_source: string;
      captures_source_text: boolean;
      supports_if_missing: boolean;
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditDestinationProfileFixture {
  cases: Array<{
    label: string;
    profile: {
      resolution_kind: string;
      resolution_source: string;
      anchor_boundary: string;
      resolution_family: string;
      resolution_source_family: string;
      anchor_boundary_family: string;
      known_resolution_kind: boolean;
      known_resolution_source: boolean;
      known_anchor_boundary: boolean;
      used_if_missing: boolean;
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditRequestFixture {
  cases: Array<{
    label: string;
    request: {
      operation_kind: string;
      content: string;
      source_label: string;
      target_selector?: string | null;
      target_selector_family?: string | null;
      target_selection?: {
        selector_kind: string;
        selection_intent: string;
        selection_intent_family?: string | null;
        known_selection_intent: boolean;
        comment_region?: string | null;
        include_trailing_gap: boolean;
        comment_anchored: boolean;
        metadata?: Record<string, unknown>;
      } | null;
      target_match?: {
        start_boundary: string;
        start_boundary_family?: string | null;
        known_start_boundary: boolean;
        end_boundary: string;
        end_boundary_family?: string | null;
        known_end_boundary: boolean;
        payload_kind: string;
        payload_family?: string | null;
        known_payload_kind: boolean;
        comment_anchored: boolean;
        trailing_gap_extended: boolean;
        metadata?: Record<string, unknown>;
      } | null;
      destination_selector?: string | null;
      destination_selector_family?: string | null;
      payload_text?: string | null;
      if_missing?: string | null;
      callable_destination?: {
        strategy_kind: string;
        anchor_text: string;
        anchor_boundary: string;
        anchor_boundary_family?: string | null;
        known_anchor_boundary: boolean;
        metadata?: Record<string, unknown>;
      } | null;
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditResultFixture {
  cases: Array<{
    label: string;
    result: {
      operation_kind: string;
      updated_content: string;
      changed: boolean;
      captured_text?: string | null;
      match_count?: number | null;
      operation_profile: StructuredEditOperationProfileFixture['cases'][number]['profile'];
      destination_profile?:
        StructuredEditDestinationProfileFixture['cases'][number]['profile'] | null;
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditParitySelectionSemanticsFixture {
  cases: Array<{
    label: string;
    request: StructuredEditRequestFixture['cases'][number]['request'];
  }>;
}

interface StructuredEditParityMatchSemanticsFixture {
  cases: Array<{
    label: string;
    request: StructuredEditRequestFixture['cases'][number]['request'];
  }>;
}

interface StructuredEditOperationTriadParityFixture {
  cases: Array<{
    label: string;
    application: StructuredEditApplicationFixture['cases'][number]['application'];
  }>;
  metadata: {
    canonical_operation_kinds: string[];
    parity_scope: string;
    remove_alias_encoded: boolean;
    source: string;
  };
}

interface StructuredEditApplicationFixture {
  cases: Array<{
    label: string;
    application: {
      request: StructuredEditRequestFixture['cases'][number]['request'];
      result: StructuredEditResultFixture['cases'][number]['result'];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditApplicationEnvelopeFixture {
  structured_edit_application: StructuredEditApplicationFixture['cases'][number]['application'];
  expected_envelope: {
    kind: StructuredEditApplicationEnvelope['kind'];
    version: number;
    application: StructuredEditApplicationFixture['cases'][number]['application'];
  };
}

interface StructuredEditApplicationEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      application: StructuredEditApplicationFixture['cases'][number]['application'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditApplicationEnvelopeApplicationFixture {
  structured_edit_application_envelope: StructuredEditApplicationEnvelopeFixture['expected_envelope'];
  expected_application: StructuredEditApplicationFixture['cases'][number]['application'];
  cases: Array<{
    label: string;
    envelope: StructuredEditApplicationEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditRequestEnvelopeFixture {
  structured_edit_request: StructuredEditRequestFixture['cases'][number]['request'];
  expected_envelope: {
    kind: StructuredEditRequestEnvelope['kind'];
    version: number;
    profile_id?: string;
    minimum_profile_status?: StructuredEditRequestEnvelope['minimum_profile_status'];
    promotion_policy_id?: string;
    request: StructuredEditRequestFixture['cases'][number]['request'];
  };
}

interface StructuredEditRequestEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      request: StructuredEditRequestFixture['cases'][number]['request'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditRequestEnvelopeApplicationFixture {
  structured_edit_request_envelope: StructuredEditRequestEnvelopeFixture['expected_envelope'];
  expected_request: StructuredEditRequestFixture['cases'][number]['request'];
  cases: Array<{
    label: string;
    envelope: StructuredEditRequestEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditExecutionReportFixture {
  cases: Array<{
    label: string;
    report: {
      application: StructuredEditApplicationFixture['cases'][number]['application'];
      provider_family: string;
      provider_backend?: string | null;
      active_profile?: ActiveProfileView;
      profile_promotion_evaluation?: ProfilePromotionEvaluation;
      profile_selection_decision?: ProfileSelectionDecision;
      profile_blocking_reasons?: readonly string[];
      diagnostics: DiagnosticFixture['diagnostics'];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderExecutionRequestFixture {
  cases: Array<{
    label: string;
    execution_request: {
      request: StructuredEditRequestFixture['cases'][number]['request'];
      provider_family: string;
      provider_backend?: string | null;
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderExecutionRequestEnvelopeFixture {
  structured_edit_provider_execution_request: StructuredEditProviderExecutionRequestFixture['cases'][number]['execution_request'];
  expected_envelope: {
    kind: StructuredEditProviderExecutionRequestEnvelope['kind'];
    version: number;
    execution_request: StructuredEditProviderExecutionRequestFixture['cases'][number]['execution_request'];
  };
}

interface StructuredEditProviderExecutionRequestEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      execution_request: StructuredEditProviderExecutionRequestFixture['cases'][number]['execution_request'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionRequestEnvelopeApplicationFixture {
  structured_edit_provider_execution_request_envelope: StructuredEditProviderExecutionRequestEnvelopeFixture['expected_envelope'];
  expected_execution_request: StructuredEditProviderExecutionRequestFixture['cases'][number]['execution_request'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderExecutionRequestEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionApplicationFixture {
  cases: Array<{
    label: string;
    application: {
      execution_request: StructuredEditProviderExecutionRequestFixture['cases'][number]['execution_request'];
      report: StructuredEditExecutionReportFixture['cases'][number]['report'];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderExecutionDispatchFixture {
  cases: Array<{
    label: string;
    dispatch: {
      execution_request: StructuredEditProviderExecutionRequestFixture['cases'][number]['execution_request'];
      resolved_provider_family: string;
      resolved_provider_backend: string;
      executor_label?: string;
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderExecutionDispatchEnvelopeFixture {
  structured_edit_provider_execution_dispatch: StructuredEditProviderExecutionDispatchFixture['cases'][number]['dispatch'];
  expected_envelope: {
    kind: StructuredEditProviderExecutionDispatchEnvelope['kind'];
    version: number;
    provider_execution_dispatch: StructuredEditProviderExecutionDispatchFixture['cases'][number]['dispatch'];
  };
}

interface StructuredEditProviderExecutionDispatchEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      provider_execution_dispatch: StructuredEditProviderExecutionDispatchFixture['cases'][number]['dispatch'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionDispatchEnvelopeApplicationFixture {
  structured_edit_provider_execution_dispatch_envelope: StructuredEditProviderExecutionDispatchEnvelopeFixture['expected_envelope'];
  expected_dispatch: StructuredEditProviderExecutionDispatchFixture['cases'][number]['dispatch'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderExecutionDispatchEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionOutcomeFixture {
  cases: Array<{
    label: string;
    outcome: {
      dispatch: StructuredEditProviderExecutionDispatchFixture['cases'][number]['dispatch'];
      application: StructuredEditProviderExecutionApplicationFixture['cases'][number]['application'];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderExecutionOutcomeEnvelopeFixture {
  structured_edit_provider_execution_outcome: StructuredEditProviderExecutionOutcomeFixture['cases'][number]['outcome'];
  expected_envelope: {
    kind: StructuredEditProviderExecutionOutcomeEnvelope['kind'];
    version: number;
    provider_execution_outcome: StructuredEditProviderExecutionOutcomeFixture['cases'][number]['outcome'];
  };
}

interface StructuredEditProviderExecutionOutcomeEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      provider_execution_outcome: StructuredEditProviderExecutionOutcomeFixture['cases'][number]['outcome'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionOutcomeEnvelopeApplicationFixture {
  structured_edit_provider_execution_outcome_envelope: StructuredEditProviderExecutionOutcomeEnvelopeFixture['expected_envelope'];
  expected_outcome: StructuredEditProviderExecutionOutcomeFixture['cases'][number]['outcome'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderExecutionOutcomeEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionOutcomeFixture {
  cases: Array<{
    label: string;
    batch_outcome: {
      outcomes: StructuredEditProviderExecutionOutcomeFixture['cases'][number]['outcome'][];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderBatchExecutionOutcomeEnvelopeFixture {
  structured_edit_provider_batch_execution_outcome: StructuredEditProviderBatchExecutionOutcomeFixture['cases'][number]['batch_outcome'];
  expected_envelope: {
    kind: StructuredEditProviderBatchExecutionOutcomeEnvelope['kind'];
    version: number;
    batch_outcome: StructuredEditProviderBatchExecutionOutcomeFixture['cases'][number]['batch_outcome'];
  };
}

interface StructuredEditProviderBatchExecutionOutcomeEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      batch_outcome: StructuredEditProviderBatchExecutionOutcomeFixture['cases'][number]['batch_outcome'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionOutcomeEnvelopeApplicationFixture {
  structured_edit_provider_batch_execution_outcome_envelope: StructuredEditProviderBatchExecutionOutcomeEnvelopeFixture['expected_envelope'];
  expected_batch_outcome: StructuredEditProviderBatchExecutionOutcomeFixture['cases'][number]['batch_outcome'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderBatchExecutionOutcomeEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionProvenanceFixture {
  cases: Array<{
    label: string;
    provenance: {
      dispatch: StructuredEditProviderExecutionDispatchFixture['cases'][number]['dispatch'];
      outcome: StructuredEditProviderExecutionOutcomeFixture['cases'][number]['outcome'];
      diagnostics: DiagnosticFixture['diagnostics'];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderExecutionProvenanceEnvelopeFixture {
  structured_edit_provider_execution_provenance: StructuredEditProviderExecutionProvenanceFixture['cases'][number]['provenance'];
  expected_envelope: {
    kind: StructuredEditProviderExecutionProvenanceEnvelope['kind'];
    version: number;
    provenance: StructuredEditProviderExecutionProvenanceFixture['cases'][number]['provenance'];
  };
}

interface StructuredEditProviderExecutionProvenanceEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      provenance: StructuredEditProviderExecutionProvenanceFixture['cases'][number]['provenance'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionProvenanceEnvelopeApplicationFixture {
  structured_edit_provider_execution_provenance_envelope: StructuredEditProviderExecutionProvenanceEnvelopeFixture['expected_envelope'];
  expected_provenance: StructuredEditProviderExecutionProvenanceFixture['cases'][number]['provenance'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderExecutionProvenanceEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionProvenanceFixture {
  cases: Array<{
    label: string;
    batch_provenance: {
      provenances: StructuredEditProviderExecutionProvenanceFixture['cases'][number]['provenance'][];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderBatchExecutionProvenanceEnvelopeFixture {
  structured_edit_provider_batch_execution_provenance: StructuredEditProviderBatchExecutionProvenanceFixture['cases'][number]['batch_provenance'];
  expected_envelope: {
    kind: StructuredEditProviderBatchExecutionProvenanceEnvelope['kind'];
    version: number;
    batch_provenance: StructuredEditProviderBatchExecutionProvenanceFixture['cases'][number]['batch_provenance'];
  };
}

interface StructuredEditProviderBatchExecutionProvenanceEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      batch_provenance: StructuredEditProviderBatchExecutionProvenanceFixture['cases'][number]['batch_provenance'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionProvenanceEnvelopeApplicationFixture {
  structured_edit_provider_batch_execution_provenance_envelope: StructuredEditProviderBatchExecutionProvenanceEnvelopeFixture['expected_envelope'];
  expected_batch_provenance: StructuredEditProviderBatchExecutionProvenanceFixture['cases'][number]['batch_provenance'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderBatchExecutionProvenanceEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionReplayBundleFixture {
  cases: Array<{
    label: string;
    replay_bundle: {
      execution_request: StructuredEditProviderExecutionRequestFixture['cases'][number]['execution_request'];
      provenance: StructuredEditProviderExecutionProvenanceFixture['cases'][number]['provenance'];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderExecutionReplayBundleEnvelopeFixture {
  structured_edit_provider_execution_replay_bundle: StructuredEditProviderExecutionReplayBundleFixture['cases'][number]['replay_bundle'];
  expected_envelope: {
    kind: StructuredEditProviderExecutionReplayBundleEnvelope['kind'];
    version: number;
    replay_bundle: StructuredEditProviderExecutionReplayBundleFixture['cases'][number]['replay_bundle'];
  };
}

interface StructuredEditProviderExecutionReplayBundleEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      replay_bundle: StructuredEditProviderExecutionReplayBundleFixture['cases'][number]['replay_bundle'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionReplayBundleEnvelopeApplicationFixture {
  structured_edit_provider_execution_replay_bundle_envelope: StructuredEditProviderExecutionReplayBundleEnvelopeFixture['expected_envelope'];
  expected_replay_bundle: StructuredEditProviderExecutionReplayBundleFixture['cases'][number]['replay_bundle'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderExecutionReplayBundleEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionReplayBundleFixture {
  cases: Array<{
    label: string;
    batch_replay_bundle: {
      replay_bundles: StructuredEditProviderExecutionReplayBundleFixture['cases'][number]['replay_bundle'][];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderBatchExecutionReplayBundleEnvelopeFixture {
  structured_edit_provider_batch_execution_replay_bundle: StructuredEditProviderBatchExecutionReplayBundleFixture['cases'][number]['batch_replay_bundle'];
  expected_envelope: {
    kind: StructuredEditProviderBatchExecutionReplayBundleEnvelope['kind'];
    version: number;
    batch_replay_bundle: StructuredEditProviderBatchExecutionReplayBundleFixture['cases'][number]['batch_replay_bundle'];
  };
}

interface StructuredEditProviderBatchExecutionReplayBundleEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      batch_replay_bundle: StructuredEditProviderBatchExecutionReplayBundleFixture['cases'][number]['batch_replay_bundle'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionReplayBundleEnvelopeApplicationFixture {
  structured_edit_provider_batch_execution_replay_bundle_envelope: StructuredEditProviderBatchExecutionReplayBundleEnvelopeFixture['expected_envelope'];
  expected_batch_replay_bundle: StructuredEditProviderBatchExecutionReplayBundleFixture['cases'][number]['batch_replay_bundle'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderBatchExecutionReplayBundleEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutorProfileFixture {
  cases: Array<{
    label: string;
    executor_profile: {
      provider_family: string;
      provider_backend: string;
      executor_label: string;
      structure_profile: StructuredEditStructureProfileFixture['cases'][number]['profile'];
      selection_profile: StructuredEditSelectionProfileFixture['cases'][number]['profile'];
      match_profile: StructuredEditMatchProfileFixture['cases'][number]['profile'];
      operation_profiles: StructuredEditOperationProfileFixture['cases'][number]['profile'][];
      destination_profile: StructuredEditDestinationProfileFixture['cases'][number]['profile'];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderExecutorOperationTriadProfileFixture extends StructuredEditProviderExecutorProfileFixture {
  metadata: {
    canonical_operation_kinds: string[];
    parity_scope: string;
    remove_alias_encoded: boolean;
    source: string;
  };
}

interface StructuredEditProviderExecutorProfileEnvelopeFixture {
  structured_edit_provider_executor_profile: StructuredEditProviderExecutorProfileFixture['cases'][number]['executor_profile'];
  expected_envelope: {
    kind: StructuredEditProviderExecutorProfileEnvelope['kind'];
    version: number;
    executor_profile: StructuredEditProviderExecutorProfileFixture['cases'][number]['executor_profile'];
  };
}

interface StructuredEditProviderExecutorProfileEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      executor_profile: StructuredEditProviderExecutorProfileFixture['cases'][number]['executor_profile'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutorProfileEnvelopeApplicationFixture {
  structured_edit_provider_executor_profile_envelope: StructuredEditProviderExecutorProfileEnvelopeFixture['expected_envelope'];
  expected_executor_profile: StructuredEditProviderExecutorProfileFixture['cases'][number]['executor_profile'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderExecutorProfileEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutorRegistryFixture {
  cases: Array<{
    label: string;
    executor_registry: {
      executor_profiles: StructuredEditProviderExecutorProfileFixture['cases'][number]['executor_profile'][];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderExecutorRegistryEnvelopeFixture {
  structured_edit_provider_executor_registry: StructuredEditProviderExecutorRegistryFixture['cases'][number]['executor_registry'];
  expected_envelope: {
    kind: StructuredEditProviderExecutorRegistryEnvelope['kind'];
    version: number;
    executor_registry: StructuredEditProviderExecutorRegistryFixture['cases'][number]['executor_registry'];
  };
}

interface StructuredEditProviderExecutorRegistryEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      executor_registry: StructuredEditProviderExecutorRegistryFixture['cases'][number]['executor_registry'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutorRegistryEnvelopeApplicationFixture {
  structured_edit_provider_executor_registry_envelope: StructuredEditProviderExecutorRegistryEnvelopeFixture['expected_envelope'];
  expected_executor_registry: StructuredEditProviderExecutorRegistryFixture['cases'][number]['executor_registry'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderExecutorRegistryEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutorSelectionPolicyFixture {
  cases: Array<{
    label: string;
    selection_policy: {
      provider_family: string;
      provider_backend?: string;
      executor_label?: string;
      selection_mode: string;
      allow_registry_fallback: boolean;
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderExecutorSelectionPolicyEnvelopeFixture {
  structured_edit_provider_executor_selection_policy: StructuredEditProviderExecutorSelectionPolicyFixture['cases'][number]['selection_policy'];
  expected_envelope: {
    kind: StructuredEditProviderExecutorSelectionPolicyEnvelope['kind'];
    version: number;
    selection_policy: StructuredEditProviderExecutorSelectionPolicyFixture['cases'][number]['selection_policy'];
  };
}

interface StructuredEditProviderExecutorSelectionPolicyEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      selection_policy: StructuredEditProviderExecutorSelectionPolicyFixture['cases'][number]['selection_policy'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutorSelectionPolicyEnvelopeApplicationFixture {
  structured_edit_provider_executor_selection_policy_envelope: StructuredEditProviderExecutorSelectionPolicyEnvelopeFixture['expected_envelope'];
  expected_selection_policy: StructuredEditProviderExecutorSelectionPolicyFixture['cases'][number]['selection_policy'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderExecutorSelectionPolicyEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutorResolutionFixture {
  cases: Array<{
    label: string;
    executor_resolution: {
      executor_registry: StructuredEditProviderExecutorRegistryFixture['cases'][number]['executor_registry'];
      selection_policy: StructuredEditProviderExecutorSelectionPolicyFixture['cases'][number]['selection_policy'];
      selected_executor_profile: StructuredEditProviderExecutorProfileFixture['cases'][number]['executor_profile'];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderExecutorResolutionEnvelopeFixture {
  structured_edit_provider_executor_resolution: StructuredEditProviderExecutorResolutionFixture['cases'][number]['executor_resolution'];
  expected_envelope: {
    kind: StructuredEditProviderExecutorResolutionEnvelope['kind'];
    version: number;
    executor_resolution: StructuredEditProviderExecutorResolutionFixture['cases'][number]['executor_resolution'];
  };
}

interface StructuredEditProviderExecutorResolutionEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      executor_resolution: StructuredEditProviderExecutorResolutionFixture['cases'][number]['executor_resolution'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutorResolutionEnvelopeApplicationFixture {
  structured_edit_provider_executor_resolution_envelope: StructuredEditProviderExecutorResolutionEnvelopeFixture['expected_envelope'];
  expected_executor_resolution: StructuredEditProviderExecutorResolutionFixture['cases'][number]['executor_resolution'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderExecutorResolutionEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionApplicationEnvelopeFixture {
  structured_edit_provider_execution_application: StructuredEditProviderExecutionApplicationFixture['cases'][number]['application'];
  expected_envelope: {
    kind: StructuredEditProviderExecutionApplicationEnvelope['kind'];
    version: number;
    provider_execution_application: StructuredEditProviderExecutionApplicationFixture['cases'][number]['application'];
  };
}

interface StructuredEditProviderExecutionApplicationEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      provider_execution_application: StructuredEditProviderExecutionApplicationFixture['cases'][number]['application'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionApplicationEnvelopeApplicationFixture {
  structured_edit_provider_execution_application_envelope: StructuredEditProviderExecutionApplicationEnvelopeFixture['expected_envelope'];
  expected_application: StructuredEditProviderExecutionApplicationFixture['cases'][number]['application'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderExecutionApplicationEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionPlanFixture {
  cases: Array<{
    label: string;
    execution_plan: {
      execution_request: StructuredEditProviderExecutionRequestFixture['cases'][number]['execution_request'];
      executor_resolution: StructuredEditProviderExecutorResolutionFixture['cases'][number]['executor_resolution'];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderExecutionHandoffFixture {
  cases: Array<{
    label: string;
    execution_handoff: {
      execution_plan: StructuredEditProviderExecutionPlanFixture['cases'][number]['execution_plan'];
      execution_dispatch: StructuredEditProviderExecutionDispatchFixture['cases'][number]['dispatch'];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderExecutionHandoffEnvelopeFixture {
  structured_edit_provider_execution_handoff: StructuredEditProviderExecutionHandoffFixture['cases'][number]['execution_handoff'];
  expected_envelope: {
    kind: StructuredEditProviderExecutionHandoffEnvelope['kind'];
    version: number;
    execution_handoff: StructuredEditProviderExecutionHandoffFixture['cases'][number]['execution_handoff'];
  };
}

interface StructuredEditProviderExecutionHandoffEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      execution_handoff: StructuredEditProviderExecutionHandoffFixture['cases'][number]['execution_handoff'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionHandoffEnvelopeApplicationFixture {
  structured_edit_provider_execution_handoff_envelope: StructuredEditProviderExecutionHandoffEnvelopeFixture['expected_envelope'];
  expected_execution_handoff: StructuredEditProviderExecutionHandoffFixture['cases'][number]['execution_handoff'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderExecutionHandoffEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionInvocationFixture {
  cases: Array<{
    label: string;
    execution_invocation: {
      execution_handoff: StructuredEditProviderExecutionHandoffFixture['cases'][number]['execution_handoff'];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderExecutionInvocationEnvelopeFixture {
  structured_edit_provider_execution_invocation: StructuredEditProviderExecutionInvocationFixture['cases'][number]['execution_invocation'];
  expected_envelope: {
    kind: StructuredEditProviderExecutionInvocationEnvelope['kind'];
    version: number;
    execution_invocation: StructuredEditProviderExecutionInvocationFixture['cases'][number]['execution_invocation'];
  };
}

interface StructuredEditProviderExecutionInvocationEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      execution_invocation: StructuredEditProviderExecutionInvocationFixture['cases'][number]['execution_invocation'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionInvocationEnvelopeApplicationFixture {
  structured_edit_provider_execution_invocation_envelope: StructuredEditProviderExecutionInvocationEnvelopeFixture['expected_envelope'];
  expected_execution_invocation: StructuredEditProviderExecutionInvocationFixture['cases'][number]['execution_invocation'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderExecutionInvocationEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionInvocationFixture {
  cases: Array<{
    label: string;
    batch_execution_invocation: {
      invocations: StructuredEditProviderExecutionInvocationFixture['cases'][number]['execution_invocation'][];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderBatchExecutionInvocationEnvelopeFixture {
  structured_edit_provider_batch_execution_invocation: StructuredEditProviderBatchExecutionInvocationFixture['cases'][number]['batch_execution_invocation'];
  expected_envelope: {
    kind: StructuredEditProviderBatchExecutionInvocationEnvelope['kind'];
    version: number;
    batch_execution_invocation: StructuredEditProviderBatchExecutionInvocationFixture['cases'][number]['batch_execution_invocation'];
  };
}

interface StructuredEditProviderBatchExecutionInvocationEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      batch_execution_invocation: StructuredEditProviderBatchExecutionInvocationFixture['cases'][number]['batch_execution_invocation'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionInvocationEnvelopeApplicationFixture {
  structured_edit_provider_batch_execution_invocation_envelope: StructuredEditProviderBatchExecutionInvocationEnvelopeFixture['expected_envelope'];
  expected_batch_execution_invocation: StructuredEditProviderBatchExecutionInvocationFixture['cases'][number]['batch_execution_invocation'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderBatchExecutionInvocationEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionRunResultFixture {
  cases: Array<{
    label: string;
    execution_run_result: {
      execution_invocation: StructuredEditProviderExecutionInvocationFixture['cases'][number]['execution_invocation'];
      outcome: StructuredEditProviderExecutionOutcomeFixture['cases'][number]['outcome'];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderExecutionRunResultEnvelopeFixture {
  structured_edit_provider_execution_run_result: StructuredEditProviderExecutionRunResultFixture['cases'][number]['execution_run_result'];
  expected_envelope: {
    kind: StructuredEditProviderExecutionRunResultEnvelope['kind'];
    version: number;
    execution_run_result: StructuredEditProviderExecutionRunResultFixture['cases'][number]['execution_run_result'];
  };
}

interface StructuredEditProviderExecutionRunResultEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      execution_run_result: StructuredEditProviderExecutionRunResultFixture['cases'][number]['execution_run_result'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionRunResultEnvelopeApplicationFixture {
  structured_edit_provider_execution_run_result_envelope: StructuredEditProviderExecutionRunResultEnvelopeFixture['expected_envelope'];
  expected_execution_run_result: StructuredEditProviderExecutionRunResultFixture['cases'][number]['execution_run_result'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderExecutionRunResultEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionRunResultFixture {
  cases: Array<{
    label: string;
    batch_execution_run_result: {
      run_results: StructuredEditProviderExecutionRunResultFixture['cases'][number]['execution_run_result'][];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderBatchExecutionRunResultEnvelopeFixture {
  structured_edit_provider_batch_execution_run_result: StructuredEditProviderBatchExecutionRunResultFixture['cases'][number]['batch_execution_run_result'];
  expected_envelope: {
    kind: StructuredEditProviderBatchExecutionRunResultEnvelope['kind'];
    version: number;
    batch_execution_run_result: StructuredEditProviderBatchExecutionRunResultFixture['cases'][number]['batch_execution_run_result'];
  };
}

interface StructuredEditProviderBatchExecutionRunResultEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      batch_execution_run_result: StructuredEditProviderBatchExecutionRunResultFixture['cases'][number]['batch_execution_run_result'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionRunResultEnvelopeApplicationFixture {
  structured_edit_provider_batch_execution_run_result_envelope: StructuredEditProviderBatchExecutionRunResultEnvelopeFixture['expected_envelope'];
  expected_batch_execution_run_result: StructuredEditProviderBatchExecutionRunResultFixture['cases'][number]['batch_execution_run_result'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderBatchExecutionRunResultEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionReceiptFixture {
  cases: Array<{
    label: string;
    execution_receipt: {
      run_result: StructuredEditProviderExecutionRunResultFixture['cases'][number]['execution_run_result'];
      provenance?: StructuredEditProviderExecutionProvenanceFixture['cases'][number]['provenance'];
      replay_bundle?: StructuredEditProviderExecutionReplayBundleFixture['cases'][number]['replay_bundle'];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderExecutionReceiptEnvelopeFixture {
  structured_edit_provider_execution_receipt: StructuredEditProviderExecutionReceiptFixture['cases'][number]['execution_receipt'];
  expected_envelope: {
    kind: StructuredEditProviderExecutionReceiptEnvelope['kind'];
    version: number;
    execution_receipt: StructuredEditProviderExecutionReceiptFixture['cases'][number]['execution_receipt'];
  };
}

interface StructuredEditProviderExecutionReceiptEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      execution_receipt: StructuredEditProviderExecutionReceiptFixture['cases'][number]['execution_receipt'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionReceiptEnvelopeApplicationFixture {
  structured_edit_provider_execution_receipt_envelope: StructuredEditProviderExecutionReceiptEnvelopeFixture['expected_envelope'];
  expected_execution_receipt: StructuredEditProviderExecutionReceiptFixture['cases'][number]['execution_receipt'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderExecutionReceiptEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionReceiptFixture {
  cases: Array<{
    label: string;
    batch_execution_receipt: {
      receipts: StructuredEditProviderExecutionReceiptFixture['cases'][number]['execution_receipt'][];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderBatchExecutionReceiptEnvelopeFixture {
  structured_edit_provider_batch_execution_receipt: StructuredEditProviderBatchExecutionReceiptFixture['cases'][number]['batch_execution_receipt'];
  expected_envelope: {
    kind: StructuredEditProviderBatchExecutionReceiptEnvelope['kind'];
    version: number;
    batch_execution_receipt: StructuredEditProviderBatchExecutionReceiptFixture['cases'][number]['batch_execution_receipt'];
  };
}

interface StructuredEditProviderBatchExecutionReceiptEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      batch_execution_receipt: StructuredEditProviderBatchExecutionReceiptFixture['cases'][number]['batch_execution_receipt'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionReceiptEnvelopeApplicationFixture {
  structured_edit_provider_batch_execution_receipt_envelope: StructuredEditProviderBatchExecutionReceiptEnvelopeFixture['expected_envelope'];
  expected_batch_execution_receipt: StructuredEditProviderBatchExecutionReceiptFixture['cases'][number]['batch_execution_receipt'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderBatchExecutionReceiptEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionReceiptReplayRequestFixture {
  cases: Array<{
    label: string;
    receipt_replay_request: {
      execution_receipt: StructuredEditProviderExecutionReceiptFixture['cases'][number]['execution_receipt'];
      replay_mode: string;
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderExecutionReceiptReplayRequestEnvelopeFixture {
  structured_edit_provider_execution_receipt_replay_request: StructuredEditProviderExecutionReceiptReplayRequestFixture['cases'][number]['receipt_replay_request'];
  expected_envelope: {
    kind: StructuredEditProviderExecutionReceiptReplayRequestEnvelope['kind'];
    version: number;
    receipt_replay_request: StructuredEditProviderExecutionReceiptReplayRequestFixture['cases'][number]['receipt_replay_request'];
  };
}

interface StructuredEditProviderExecutionReceiptReplayRequestEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      receipt_replay_request: StructuredEditProviderExecutionReceiptReplayRequestFixture['cases'][number]['receipt_replay_request'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionReceiptReplayRequestEnvelopeApplicationFixture {
  structured_edit_provider_execution_receipt_replay_request_envelope: StructuredEditProviderExecutionReceiptReplayRequestEnvelopeFixture['expected_envelope'];
  expected_receipt_replay_request: StructuredEditProviderExecutionReceiptReplayRequestFixture['cases'][number]['receipt_replay_request'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderExecutionReceiptReplayRequestEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionReceiptReplayRequestFixture {
  cases: Array<{
    label: string;
    batch_receipt_replay_request: {
      requests: StructuredEditProviderExecutionReceiptReplayRequestFixture['cases'][number]['receipt_replay_request'][];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderBatchExecutionReceiptReplayRequestEnvelopeFixture {
  structured_edit_provider_batch_execution_receipt_replay_request: StructuredEditProviderBatchExecutionReceiptReplayRequestFixture['cases'][number]['batch_receipt_replay_request'];
  expected_envelope: {
    kind: StructuredEditProviderBatchExecutionReceiptReplayRequestEnvelope['kind'];
    version: number;
    batch_receipt_replay_request: StructuredEditProviderBatchExecutionReceiptReplayRequestFixture['cases'][number]['batch_receipt_replay_request'];
  };
}

interface StructuredEditProviderBatchExecutionReceiptReplayRequestEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      batch_receipt_replay_request: StructuredEditProviderBatchExecutionReceiptReplayRequestFixture['cases'][number]['batch_receipt_replay_request'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionReceiptReplayRequestEnvelopeApplicationFixture {
  structured_edit_provider_batch_execution_receipt_replay_request_envelope: StructuredEditProviderBatchExecutionReceiptReplayRequestEnvelopeFixture['expected_envelope'];
  expected_batch_receipt_replay_request: StructuredEditProviderBatchExecutionReceiptReplayRequestFixture['cases'][number]['batch_receipt_replay_request'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderBatchExecutionReceiptReplayRequestEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionReceiptReplayApplicationFixture {
  cases: Array<{
    label: string;
    receipt_replay_application: {
      receipt_replay_request: StructuredEditProviderExecutionReceiptReplayRequestFixture['cases'][number]['receipt_replay_request'];
      run_result: StructuredEditProviderExecutionRunResultFixture['cases'][number]['execution_run_result'];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderExecutionReceiptReplayApplicationEnvelopeFixture {
  structured_edit_provider_execution_receipt_replay_application: StructuredEditProviderExecutionReceiptReplayApplicationFixture['cases'][number]['receipt_replay_application'];
  expected_envelope: {
    kind: StructuredEditProviderExecutionReceiptReplayApplicationEnvelope['kind'];
    version: number;
    receipt_replay_application: StructuredEditProviderExecutionReceiptReplayApplicationFixture['cases'][number]['receipt_replay_application'];
  };
}

interface StructuredEditProviderExecutionReceiptReplayApplicationEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      receipt_replay_application: StructuredEditProviderExecutionReceiptReplayApplicationFixture['cases'][number]['receipt_replay_application'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionReceiptReplayApplicationEnvelopeApplicationFixture {
  structured_edit_provider_execution_receipt_replay_application_envelope: StructuredEditProviderExecutionReceiptReplayApplicationEnvelopeFixture['expected_envelope'];
  expected_receipt_replay_application: StructuredEditProviderExecutionReceiptReplayApplicationFixture['cases'][number]['receipt_replay_application'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderExecutionReceiptReplayApplicationEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionReceiptReplayApplicationFixture {
  cases: Array<{
    label: string;
    batch_receipt_replay_application: {
      applications: StructuredEditProviderExecutionReceiptReplayApplicationFixture['cases'][number]['receipt_replay_application'][];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderBatchExecutionReceiptReplayApplicationEnvelopeFixture {
  structured_edit_provider_batch_execution_receipt_replay_application: StructuredEditProviderBatchExecutionReceiptReplayApplicationFixture['cases'][number]['batch_receipt_replay_application'];
  expected_envelope: {
    kind: StructuredEditProviderBatchExecutionReceiptReplayApplicationEnvelope['kind'];
    version: number;
    batch_receipt_replay_application: StructuredEditProviderBatchExecutionReceiptReplayApplicationFixture['cases'][number]['batch_receipt_replay_application'];
  };
}

interface StructuredEditProviderBatchExecutionReceiptReplayApplicationEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      batch_receipt_replay_application: StructuredEditProviderBatchExecutionReceiptReplayApplicationFixture['cases'][number]['batch_receipt_replay_application'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionReceiptReplayApplicationEnvelopeApplicationFixture {
  structured_edit_provider_batch_execution_receipt_replay_application_envelope: StructuredEditProviderBatchExecutionReceiptReplayApplicationEnvelopeFixture['expected_envelope'];
  expected_batch_receipt_replay_application: StructuredEditProviderBatchExecutionReceiptReplayApplicationFixture['cases'][number]['batch_receipt_replay_application'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderBatchExecutionReceiptReplayApplicationEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionReceiptReplaySessionFixture {
  cases: Array<{
    label: string;
    receipt_replay_session: {
      receipt_replay_application: StructuredEditProviderExecutionReceiptReplayApplicationFixture['cases'][number]['receipt_replay_application'];
      execution_receipt: StructuredEditProviderExecutionReceiptFixture['cases'][number]['execution_receipt'];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderExecutionReceiptReplaySessionEnvelopeFixture {
  structured_edit_provider_execution_receipt_replay_session: StructuredEditProviderExecutionReceiptReplaySessionFixture['cases'][number]['receipt_replay_session'];
  expected_envelope: {
    kind: StructuredEditProviderExecutionReceiptReplaySessionEnvelope['kind'];
    version: number;
    receipt_replay_session: StructuredEditProviderExecutionReceiptReplaySessionFixture['cases'][number]['receipt_replay_session'];
  };
}

interface StructuredEditProviderExecutionReceiptReplaySessionEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      receipt_replay_session: StructuredEditProviderExecutionReceiptReplaySessionFixture['cases'][number]['receipt_replay_session'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionReceiptReplaySessionEnvelopeApplicationFixture {
  structured_edit_provider_execution_receipt_replay_session_envelope: StructuredEditProviderExecutionReceiptReplaySessionEnvelopeFixture['expected_envelope'];
  expected_receipt_replay_session: StructuredEditProviderExecutionReceiptReplaySessionFixture['cases'][number]['receipt_replay_session'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderExecutionReceiptReplaySessionEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionReceiptReplaySessionFixture {
  cases: Array<{
    label: string;
    batch_receipt_replay_session: {
      sessions: StructuredEditProviderExecutionReceiptReplaySessionFixture['cases'][number]['receipt_replay_session'][];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderBatchExecutionReceiptReplaySessionEnvelopeFixture {
  structured_edit_provider_batch_execution_receipt_replay_session: StructuredEditProviderBatchExecutionReceiptReplaySessionFixture['cases'][number]['batch_receipt_replay_session'];
  expected_envelope: {
    kind: StructuredEditProviderBatchExecutionReceiptReplaySessionEnvelope['kind'];
    version: number;
    batch_receipt_replay_session: StructuredEditProviderBatchExecutionReceiptReplaySessionFixture['cases'][number]['batch_receipt_replay_session'];
  };
}

interface StructuredEditProviderBatchExecutionReceiptReplaySessionEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      batch_receipt_replay_session: StructuredEditProviderBatchExecutionReceiptReplaySessionFixture['cases'][number]['batch_receipt_replay_session'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionReceiptReplaySessionEnvelopeApplicationFixture {
  structured_edit_provider_batch_execution_receipt_replay_session_envelope: StructuredEditProviderBatchExecutionReceiptReplaySessionEnvelopeFixture['expected_envelope'];
  expected_batch_receipt_replay_session: StructuredEditProviderBatchExecutionReceiptReplaySessionFixture['cases'][number]['batch_receipt_replay_session'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderBatchExecutionReceiptReplaySessionEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionHandoffFixture {
  cases: Array<{
    label: string;
    batch_execution_handoff: {
      handoffs: StructuredEditProviderExecutionHandoffFixture['cases'][number]['execution_handoff'][];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderBatchExecutionHandoffEnvelopeFixture {
  structured_edit_provider_batch_execution_handoff: StructuredEditProviderBatchExecutionHandoffFixture['cases'][number]['batch_execution_handoff'];
  expected_envelope: {
    kind: StructuredEditProviderBatchExecutionHandoffEnvelope['kind'];
    version: number;
    batch_execution_handoff: StructuredEditProviderBatchExecutionHandoffFixture['cases'][number]['batch_execution_handoff'];
  };
}

interface StructuredEditProviderBatchExecutionHandoffEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      batch_execution_handoff: StructuredEditProviderBatchExecutionHandoffFixture['cases'][number]['batch_execution_handoff'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionHandoffEnvelopeApplicationFixture {
  structured_edit_provider_batch_execution_handoff_envelope: StructuredEditProviderBatchExecutionHandoffEnvelopeFixture['expected_envelope'];
  expected_batch_execution_handoff: StructuredEditProviderBatchExecutionHandoffFixture['cases'][number]['batch_execution_handoff'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderBatchExecutionHandoffEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionPlanEnvelopeFixture {
  structured_edit_provider_execution_plan: StructuredEditProviderExecutionPlanFixture['cases'][number]['execution_plan'];
  expected_envelope: {
    kind: StructuredEditProviderExecutionPlanEnvelope['kind'];
    version: number;
    execution_plan: StructuredEditProviderExecutionPlanFixture['cases'][number]['execution_plan'];
  };
}

interface StructuredEditProviderExecutionPlanEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      execution_plan: StructuredEditProviderExecutionPlanFixture['cases'][number]['execution_plan'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderExecutionPlanEnvelopeApplicationFixture {
  structured_edit_provider_execution_plan_envelope: StructuredEditProviderExecutionPlanEnvelopeFixture['expected_envelope'];
  expected_execution_plan: StructuredEditProviderExecutionPlanFixture['cases'][number]['execution_plan'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderExecutionPlanEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionPlanFixture {
  cases: Array<{
    label: string;
    batch_execution_plan: {
      plans: StructuredEditProviderExecutionPlanFixture['cases'][number]['execution_plan'][];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderBatchExecutionPlanEnvelopeFixture {
  structured_edit_provider_batch_execution_plan: StructuredEditProviderBatchExecutionPlanFixture['cases'][number]['batch_execution_plan'];
  expected_envelope: {
    kind: StructuredEditProviderBatchExecutionPlanEnvelope['kind'];
    version: number;
    batch_execution_plan: StructuredEditProviderBatchExecutionPlanFixture['cases'][number]['batch_execution_plan'];
  };
}

interface StructuredEditProviderBatchExecutionPlanEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      batch_execution_plan: StructuredEditProviderBatchExecutionPlanFixture['cases'][number]['batch_execution_plan'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionPlanEnvelopeApplicationFixture {
  structured_edit_provider_batch_execution_plan_envelope: StructuredEditProviderBatchExecutionPlanEnvelopeFixture['expected_envelope'];
  expected_batch_execution_plan: StructuredEditProviderBatchExecutionPlanFixture['cases'][number]['batch_execution_plan'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderBatchExecutionPlanEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditExecutionReportEnvelopeFixture {
  structured_edit_execution_report: StructuredEditExecutionReportFixture['cases'][number]['report'];
  expected_envelope: {
    kind: StructuredEditExecutionReportEnvelope['kind'];
    version: number;
    report: StructuredEditExecutionReportFixture['cases'][number]['report'];
  };
}

interface StructuredEditProfilePromotionEnvelopeFixture {
  structured_edit_request: StructuredEditRequestFixture['cases'][number]['request'];
  profile_selection_requirement: ProfileSelectionRequirement;
  expected_request_envelope: StructuredEditRequestEnvelopeFixture['expected_envelope'];
  structured_edit_execution_report: StructuredEditExecutionReportFixture['cases'][number]['report'];
  expected_execution_report_envelope: StructuredEditExecutionReportEnvelopeFixture['expected_envelope'];
  expected: {
    rejection_code: string;
    profile_blocking_reason_count: number;
  };
}

interface StructuredEditExecutionReportEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      report: StructuredEditExecutionReportFixture['cases'][number]['report'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditExecutionReportEnvelopeApplicationFixture {
  structured_edit_execution_report_envelope: StructuredEditExecutionReportEnvelopeFixture['expected_envelope'];
  expected_report: StructuredEditExecutionReportFixture['cases'][number]['report'];
  cases: Array<{
    label: string;
    envelope: StructuredEditExecutionReportEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditBatchRequestFixture {
  cases: Array<{
    label: string;
    batch_request: {
      requests: StructuredEditRequestFixture['cases'][number]['request'][];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderBatchExecutionRequestFixture {
  cases: Array<{
    label: string;
    batch_execution_request: {
      requests: StructuredEditProviderExecutionRequestFixture['cases'][number]['execution_request'][];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderBatchExecutionRequestEnvelopeFixture {
  structured_edit_provider_batch_execution_request: StructuredEditProviderBatchExecutionRequestFixture['cases'][number]['batch_execution_request'];
  expected_envelope: {
    kind: StructuredEditProviderBatchExecutionRequestEnvelope['kind'];
    version: number;
    batch_execution_request: StructuredEditProviderBatchExecutionRequestFixture['cases'][number]['batch_execution_request'];
  };
}

interface StructuredEditProviderBatchExecutionRequestEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      batch_execution_request: StructuredEditProviderBatchExecutionRequestFixture['cases'][number]['batch_execution_request'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionRequestEnvelopeApplicationFixture {
  structured_edit_provider_batch_execution_request_envelope: StructuredEditProviderBatchExecutionRequestEnvelopeFixture['expected_envelope'];
  expected_batch_execution_request: StructuredEditProviderBatchExecutionRequestFixture['cases'][number]['batch_execution_request'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderBatchExecutionRequestEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionDispatchFixture {
  cases: Array<{
    label: string;
    batch_dispatch: {
      dispatches: StructuredEditProviderExecutionDispatchFixture['cases'][number]['dispatch'][];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderBatchExecutionDispatchEnvelopeFixture {
  structured_edit_provider_batch_execution_dispatch: StructuredEditProviderBatchExecutionDispatchFixture['cases'][number]['batch_dispatch'];
  expected_envelope: {
    kind: StructuredEditProviderBatchExecutionDispatchEnvelope['kind'];
    version: number;
    batch_dispatch: StructuredEditProviderBatchExecutionDispatchFixture['cases'][number]['batch_dispatch'];
  };
}

interface StructuredEditProviderBatchExecutionDispatchEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      batch_dispatch: StructuredEditProviderBatchExecutionDispatchFixture['cases'][number]['batch_dispatch'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionDispatchEnvelopeApplicationFixture {
  structured_edit_provider_batch_execution_dispatch_envelope: StructuredEditProviderBatchExecutionDispatchEnvelopeFixture['expected_envelope'];
  expected_batch_dispatch: StructuredEditProviderBatchExecutionDispatchFixture['cases'][number]['batch_dispatch'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderBatchExecutionDispatchEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionReportFixture {
  cases: Array<{
    label: string;
    batch_report: {
      applications: StructuredEditProviderExecutionApplicationFixture['cases'][number]['application'][];
      diagnostics: DiagnosticFixture['diagnostics'];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditProviderBatchExecutionReportEnvelopeFixture {
  structured_edit_provider_batch_execution_report: StructuredEditProviderBatchExecutionReportFixture['cases'][number]['batch_report'];
  expected_envelope: {
    kind: StructuredEditProviderBatchExecutionReportEnvelope['kind'];
    version: number;
    batch_report: StructuredEditProviderBatchExecutionReportFixture['cases'][number]['batch_report'];
  };
}

interface StructuredEditProviderBatchExecutionReportEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      batch_report: StructuredEditProviderBatchExecutionReportFixture['cases'][number]['batch_report'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditProviderBatchExecutionReportEnvelopeApplicationFixture {
  structured_edit_provider_batch_execution_report_envelope: StructuredEditProviderBatchExecutionReportEnvelopeFixture['expected_envelope'];
  expected_batch_report: StructuredEditProviderBatchExecutionReportFixture['cases'][number]['batch_report'];
  cases: Array<{
    label: string;
    envelope: StructuredEditProviderBatchExecutionReportEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditBatchReportFixture {
  cases: Array<{
    label: string;
    batch_report: {
      reports: StructuredEditExecutionReportFixture['cases'][number]['report'][];
      diagnostics: DiagnosticFixture['diagnostics'];
      metadata?: Record<string, unknown>;
    };
  }>;
}

interface StructuredEditBatchReportEnvelopeFixture {
  structured_edit_batch_report: StructuredEditBatchReportFixture['cases'][number]['batch_report'];
  expected_envelope: {
    kind: StructuredEditBatchReportEnvelope['kind'];
    version: number;
    batch_report: StructuredEditBatchReportFixture['cases'][number]['batch_report'];
  };
}

interface StructuredEditBatchReportEnvelopeRejectionFixture {
  cases: Array<{
    label: string;
    envelope: {
      kind: string;
      version: number;
      batch_report: StructuredEditBatchReportFixture['cases'][number]['batch_report'];
    };
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface StructuredEditBatchReportEnvelopeApplicationFixture {
  structured_edit_batch_report_envelope: StructuredEditBatchReportEnvelopeFixture['expected_envelope'];
  expected_batch_report: StructuredEditBatchReportFixture['cases'][number]['batch_report'];
  cases: Array<{
    label: string;
    envelope: StructuredEditBatchReportEnvelopeRejectionFixture['cases'][number]['envelope'];
    expected_error: StructuredEditTransportImportError;
  }>;
}

interface ProjectedChildReviewCasesFixture {
  cases: Array<{
    case_id: string;
    parent_operation_id: string;
    child_operation_id: string;
    surface_path: string;
    delegated_case_id: string;
    delegated_apply_group: string;
    delegated_runtime_surface_path: string;
  }>;
}

interface ProjectedChildReviewGroupsFixture extends ProjectedChildReviewCasesFixture {
  expected_groups: Array<{
    delegated_apply_group: string;
    parent_operation_id: string;
    child_operation_id: string;
    delegated_runtime_surface_path: string;
    case_ids: string[];
    delegated_case_ids: string[];
  }>;
}

interface ProjectedChildReviewGroupProgressFixture {
  groups: ProjectedChildReviewGroupsFixture['expected_groups'];
  resolved_case_ids: string[];
  expected_progress: Array<{
    delegated_apply_group: string;
    parent_operation_id: string;
    child_operation_id: string;
    delegated_runtime_surface_path: string;
    resolved_case_ids: string[];
    pending_case_ids: string[];
    complete: boolean;
  }>;
}

interface ProjectedChildGroupReviewRequestFixture {
  family: string;
  group: ProjectedChildReviewGroupsFixture['expected_groups'][number];
  expected_request: {
    id: string;
    kind: ReviewRequest['kind'];
    family: string;
    message: string;
    blocking: boolean;
    delegated_group: ProjectedChildReviewGroupsFixture['expected_groups'][number];
    action_offers: Array<{
      action: ReviewActionOffer['action'];
      requires_context: boolean;
      payload_kind?: ReviewActionOffer['payloadKind'];
    }>;
    default_action?: ReviewRequest['defaultAction'];
  };
}

interface ProjectedChildGroupsAcceptedForApplyFixture {
  family: string;
  groups: ProjectedChildReviewGroupsFixture['expected_groups'];
  decisions: Array<{
    request_id: string;
    action: ReviewDecision['action'];
  }>;
  expected_accepted_groups: ProjectedChildReviewGroupsFixture['expected_groups'];
}

interface DelegatedChildGroupReviewStateFixture {
  family: string;
  groups: ProjectedChildReviewGroupsFixture['expected_groups'];
  decisions: Array<{
    request_id: string;
    action: ReviewDecision['action'];
  }>;
  expected_state: {
    requests: Array<{
      id: string;
      kind: ReviewRequest['kind'];
      family: string;
      message: string;
      blocking: boolean;
      delegated_group: ProjectedChildReviewGroupsFixture['expected_groups'][number];
      action_offers: Array<{
        action: ReviewActionOffer['action'];
        requires_context: boolean;
        payload_kind?: ReviewActionOffer['payloadKind'];
      }>;
      default_action?: ReviewRequest['defaultAction'];
    }>;
    accepted_groups: ProjectedChildReviewGroupsFixture['expected_groups'];
    applied_decisions: Array<{
      request_id: string;
      action: ReviewDecision['action'];
    }>;
    diagnostics: Diagnostic[];
  };
}

interface ProjectedChildReviewGroupsReadyForApplyFixture {
  groups: ProjectedChildReviewGroupsFixture['expected_groups'];
  resolved_case_ids: string[];
  expected_ready_groups: ProjectedChildReviewGroupsFixture['expected_groups'];
}

interface ConformanceSelectionFixtureCase {
  ref: ConformanceCaseRef;
  family_profile: {
    family: string;
    supported_dialects: string[];
    supported_policies: PolicyReference[];
  };
  feature_profile: {
    backend: string;
    supports_dialects: boolean;
    supported_policies: PolicyReference[];
  };
  requirements: ConformanceCaseRequirements;
  expected: ConformanceCaseSelection;
}

interface ConformanceSelectionFixture {
  cases: ConformanceSelectionFixtureCase[];
}

interface ConformanceCaseRunnerFixtureCase {
  run: {
    ref: ConformanceCaseRef;
    requirements: ConformanceCaseRequirements;
    family_profile: {
      family: string;
      supported_dialects: string[];
      supported_policies: PolicyReference[];
    };
    feature_profile?: {
      backend: string;
      supports_dialects: boolean;
      supported_policies: PolicyReference[];
    };
  };
  execution: ConformanceCaseExecution;
  expected: ConformanceCaseResult;
}

interface ConformanceCaseRunnerFixture {
  cases: ConformanceCaseRunnerFixtureCase[];
}

interface ConformanceSuiteRunnerFixture {
  cases: Array<{
    ref: ConformanceCaseRef;
    requirements: ConformanceCaseRequirements;
    family_profile: {
      family: string;
      supported_dialects: string[];
      supported_policies: PolicyReference[];
    };
    feature_profile?: {
      backend: string;
      supports_dialects: boolean;
      supported_policies: PolicyReference[];
    };
  }>;
  executions: Record<string, ConformanceCaseExecution>;
  expected_results: ConformanceCaseResult[];
}

interface ConformanceSuitePlanFixture {
  family: string;
  roles: string[];
  family_profile: {
    family: string;
    supported_dialects: string[];
    supported_policies: PolicyReference[];
  };
  feature_profile?: {
    backend: string;
    supports_dialects: boolean;
    supported_policies: PolicyReference[];
  };
  expected: {
    family: string;
    entries: Array<{
      ref: ConformanceCaseRef;
      path: string[];
      run: {
        ref: ConformanceCaseRef;
        requirements: ConformanceCaseRequirements;
        family_profile: {
          family: string;
          supported_dialects: string[];
          supported_policies: PolicyReference[];
        };
        feature_profile?: {
          backend: string;
          supports_dialects: boolean;
          supported_policies: PolicyReference[];
        };
      };
    }>;
    missing_roles: string[];
  };
}

interface PlannedConformanceSuiteRunnerFixture {
  plan: ConformanceSuitePlanFixture['expected'];
  executions: Record<string, ConformanceCaseExecution>;
  expected_results: ConformanceCaseResult[];
}

interface PlannedConformanceSuiteReportFixture {
  plan: ConformanceSuitePlanFixture['expected'];
  executions: Record<string, ConformanceCaseExecution>;
  expected_report: ConformanceSuiteReport;
}

interface ManifestRequirementsFixture {
  family: string;
  roles: string[];
  family_profile: {
    family: string;
    supported_dialects: string[];
    supported_policies: PolicyReference[];
  };
  expected_requirements: Record<string, ConformanceCaseRequirements>;
}

interface ManifestBackendRequirementsFixture {
  manifest: ConformanceManifest;
  family: string;
  roles: string[];
  family_profile: ManifestRequirementsFixture['family_profile'];
  feature_profile: {
    backend: string;
    supports_dialects: boolean;
    supported_policies: PolicyReference[];
  };
  expected: ConformanceSuitePlanFixture['expected'];
}

interface ManifestBackendReportFixture {
  manifest: ConformanceManifest;
  family: string;
  roles: string[];
  family_profile: ManifestRequirementsFixture['family_profile'];
  feature_profile: ManifestBackendRequirementsFixture['feature_profile'];
  expected_report: ConformanceSuiteReport;
}

interface SuiteDefinitionsFixture {
  suite_selector: ConformanceSuiteSelector;
  expected: ConformanceSuiteDefinition;
}

interface NamedSuiteReportFixture {
  suite_selector: ConformanceSuiteSelector;
  family_profile: {
    family: string;
    supported_dialects: string[];
    supported_policies: PolicyReference[];
  };
  executions: Record<string, ConformanceCaseExecution>;
  expected_report: ConformanceSuiteReport;
}

interface NamedSuiteRunnerFixture {
  suite_selector: ConformanceSuiteSelector;
  family_profile: NamedSuiteReportFixture['family_profile'];
  executions: Record<string, ConformanceCaseExecution>;
  expected_results: ConformanceCaseResult[];
}

interface SuiteNamesFixture {
  suite_selectors: ConformanceSuiteSelector[];
}

interface NamedSuiteEntryFixture {
  suite_selector: ConformanceSuiteSelector;
  family_profile: NamedSuiteReportFixture['family_profile'];
  executions: Record<string, ConformanceCaseExecution>;
  expected_entry: NamedConformanceSuiteReport;
}

interface FamilyPlanContextFixture {
  context: ConformanceFamilyPlanContext;
}

interface NamedSuitePlanEntryFixture {
  suite_selector: ConformanceSuiteSelector;
  context: ConformanceFamilyPlanContext;
  expected_entry: NamedConformanceSuitePlan;
}

interface NamedSuitePlansFixture {
  contexts: Record<string, ConformanceFamilyPlanContext>;
  expected_entries: NamedConformanceSuitePlan[];
}

interface NamedSuiteResultsFixture {
  suite_selector: ConformanceSuiteSelector;
  family_profile: NamedSuiteReportFixture['family_profile'];
  executions: Record<string, ConformanceCaseExecution>;
  expected_entry: NamedConformanceSuiteResults;
}

interface NamedSuiteRunnerEntriesFixture {
  contexts: Record<string, ConformanceFamilyPlanContext>;
  executions: Record<string, ConformanceCaseExecution>;
  expected_entries: NamedConformanceSuiteResults[];
}

interface NamedSuiteReportEntriesFixture {
  contexts: Record<string, ConformanceFamilyPlanContext>;
  executions: Record<string, ConformanceCaseExecution>;
  expected_entries: NamedConformanceSuiteReport[];
}

interface NamedSuiteSummaryFixture {
  entries: NamedConformanceSuiteReport[];
  expected_summary: ConformanceSuiteSummary;
}

interface NamedSuiteReportEnvelopeFixture {
  entries: NamedConformanceSuiteReport[];
  expected_report: NamedConformanceSuiteReportEnvelope;
}

interface NamedSuiteReportManifestFixture {
  contexts: Record<string, ConformanceFamilyPlanContext>;
  executions: Record<string, ConformanceCaseExecution>;
  expected_report: NamedConformanceSuiteReportEnvelope;
}

interface DefaultFamilyContextFixture {
  family: string;
  family_profile: NamedSuiteReportFixture['family_profile'];
  expected_context: {
    family_profile: NamedSuiteReportFixture['family_profile'];
  };
  expected_diagnostic: Diagnostic;
}

interface ExplicitFamilyContextModeFixture {
  manifest: ConformanceManifest;
  options: {
    contexts: Record<string, ConformanceFamilyPlanContext>;
    family_profiles: Record<string, NamedSuiteReportFixture['family_profile']>;
    require_explicit_contexts: boolean;
  };
  expected_diagnostic: Diagnostic;
}

interface MissingSuiteRolesFixture {
  manifest: ConformanceManifest;
  options: {
    contexts: Record<string, ConformanceFamilyPlanContext>;
  };
  expected_diagnostic: Diagnostic;
}

interface ConformanceManifestReportFixture {
  manifest: ConformanceManifest;
  options: {
    contexts: Record<string, ConformanceFamilyPlanContext>;
    family_profiles: Record<string, NamedSuiteReportFixture['family_profile']>;
  };
  executions: Record<string, ConformanceCaseExecution>;
  expected_report: ConformanceManifestReport;
}

interface ReviewHostHintsFixture {
  options: {
    require_explicit_contexts?: boolean;
    interactive?: boolean;
  };
  expected_hints: {
    interactive: boolean;
    require_explicit_contexts: boolean;
  };
}

interface FamilyContextReviewRequestFixture {
  family: string;
  options: {
    family_profiles: Record<string, NamedSuiteReportFixture['family_profile']>;
    require_explicit_contexts: boolean;
    review_decisions?: Array<{
      request_id: string;
      action: ReviewDecision['action'];
      context?: {
        family_profile: NamedSuiteReportFixture['family_profile'];
        feature_profile?: {
          backend: string;
          supports_dialects: boolean;
          supported_policies: PolicyReference[];
        };
      };
    }>;
  };
  expected_diagnostic: Diagnostic;
  expected_request: {
    id: string;
    kind: ReviewRequest['kind'];
    family: string;
    message: string;
    blocking: boolean;
    proposed_context?: {
      family_profile: NamedSuiteReportFixture['family_profile'];
      feature_profile?: {
        backend: string;
        supports_dialects: boolean;
        supported_policies: PolicyReference[];
      };
    };
    action_offers: Array<{
      action: ReviewActionOffer['action'];
      requires_context: boolean;
      payload_kind?: ReviewActionOffer['payloadKind'];
    }>;
    default_action?: ReviewRequest['defaultAction'];
  };
}

interface ConformanceManifestReviewStateFixture {
  manifest: ConformanceManifest;
  options: {
    contexts?: Record<string, ConformanceFamilyPlanContext>;
    family_profiles?: Record<string, NamedSuiteReportFixture['family_profile']>;
    require_explicit_contexts?: boolean;
    interactive?: boolean;
    review_decisions?: Array<{
      request_id: string;
      action: ReviewDecision['action'];
      context?: {
        family_profile: NamedSuiteReportFixture['family_profile'];
        feature_profile?: {
          backend: string;
          supports_dialects: boolean;
          supported_policies: PolicyReference[];
        };
      };
    }>;
    review_replay_context?: {
      surface: 'conformance_manifest';
      families: string[];
      require_explicit_contexts: boolean;
    };
  };
  executions: Record<string, ConformanceCaseExecution>;
  expected_state: {
    report: {
      entries: readonly NamedConformanceSuiteReport[];
      summary: ConformanceSuiteSummary;
    };
    diagnostics: Diagnostic[];
    requests: Array<{
      id: string;
      kind: ReviewRequest['kind'];
      family: string;
      message: string;
      blocking: boolean;
      action_offers: Array<{
        action: ReviewActionOffer['action'];
        requires_context: boolean;
        payload_kind?: ReviewActionOffer['payloadKind'];
      }>;
      default_action?: ReviewRequest['defaultAction'];
    }>;
    applied_decisions: Array<{
      request_id: string;
      action: ReviewDecision['action'];
    }>;
    host_hints: {
      interactive: boolean;
      require_explicit_contexts: boolean;
    };
    replay_context: {
      surface: 'conformance_manifest';
      families: string[];
      require_explicit_contexts: boolean;
    };
  };
}

interface ReviewReplayCompatibilityFixture {
  current_context: {
    surface: 'conformance_manifest';
    families: string[];
    require_explicit_contexts: boolean;
  };
  compatible_context: {
    surface: 'conformance_manifest';
    families: string[];
    require_explicit_contexts: boolean;
  };
  incompatible_context: {
    surface: 'conformance_manifest';
    families: string[];
    require_explicit_contexts: boolean;
  };
}

interface ReviewRequestIdsFixture {
  manifest: ConformanceManifest;
  options: {
    contexts?: Record<string, ConformanceFamilyPlanContext>;
    family_profiles?: Record<string, NamedSuiteReportFixture['family_profile']>;
    require_explicit_contexts?: boolean;
  };
  expected_request_ids: string[];
}

interface ReviewReplayBundleFixture {
  replay_bundle: {
    replay_context: {
      surface: 'conformance_manifest';
      families: string[];
      require_explicit_contexts: boolean;
    };
    decisions: Array<{
      request_id: string;
      action: ReviewDecision['action'];
      context?: {
        family_profile: NamedSuiteReportFixture['family_profile'];
        feature_profile?: {
          backend: string;
          supports_dialects: boolean;
          supported_policies: PolicyReference[];
        };
      };
    }>;
    reviewed_nested_executions?: ReviewedNestedExecutionFixture['execution'][];
  };
}

interface ReviewStateJsonRoundtripFixture {
  state: ConformanceManifestReviewStateFixture['expected_state'];
}

interface ReviewStateEnvelopeFixture {
  state: ConformanceManifestReviewStateFixture['expected_state'];
  expected_envelope: {
    kind: 'conformance_manifest_review_state';
    version: 1;
    state: ConformanceManifestReviewStateFixture['expected_state'];
  };
}

interface ReviewReplayBundleEnvelopeFixture extends ReviewReplayBundleFixture {
  expected_envelope: {
    kind: 'review_replay_bundle';
    version: 1;
    replay_bundle: ReviewReplayBundleFixture['replay_bundle'];
  };
}

interface ReviewTransportRejectionFixture {
  cases: Array<{
    label: string;
    envelope: Record<string, unknown>;
    expected_error: ReviewTransportImportError;
  }>;
}

interface ReviewedNestedExecutionFixture {
  execution: {
    family: string;
    review_state: {
      requests: Array<{
        id: string;
        kind: ReviewRequest['kind'];
        family: string;
        message: string;
        blocking: boolean;
        proposed_context?: {
          family_profile: NamedSuiteReportFixture['family_profile'];
          feature_profile?: {
            backend: string;
            supports_dialects: boolean;
            supported_policies: PolicyReference[];
          };
        };
        delegated_group?: ProjectedChildReviewGroupsFixture['expected_groups'][number];
        action_offers: Array<{
          action: ReviewActionOffer['action'];
          requires_context: boolean;
          payload_kind?: ReviewActionOffer['payloadKind'];
        }>;
        default_action?: ReviewRequest['defaultAction'];
      }>;
      accepted_groups: ProjectedChildReviewGroupsFixture['expected_groups'];
      applied_decisions: ReviewDecisionFixture[];
      diagnostics: DiagnosticFixtureEntry[];
    };
    applied_children: Array<{
      operation_id: string;
      output: string;
    }>;
  };
}

interface ReviewedNestedExecutionEnvelopeFixture extends ReviewedNestedExecutionFixture {
  expected_envelope: {
    kind: 'reviewed_nested_execution';
    version: 1;
    execution: ReviewedNestedExecutionFixture['execution'];
  };
}

interface ReviewedNestedExecutionPayloadFixture {
  family: string;
  review_state: ReviewedNestedExecutionFixture['execution']['review_state'];
  applied_children: ReviewedNestedExecutionFixture['execution']['applied_children'];
  expected_execution: ReviewedNestedExecutionFixture['execution'];
}

interface ReviewedNestedExecutionApplicationFixture {
  replay_bundle?: {
    replay_context: ConformanceManifestReviewStateFixture['expected_state']['replay_context'];
    decisions: ReviewDecisionFixture[];
    reviewed_nested_executions: ReviewedNestedExecutionFixture['execution'][];
  };
  review_state?: ConformanceManifestReviewStateFixture['expected_state'];
  expected_results: Array<{
    execution_family: string;
    result: {
      ok: boolean;
      diagnostics: DiagnosticFixtureEntry[];
      output?: string;
      policies: PolicyReference[];
    };
  }>;
}

interface ReviewedNestedExecutionEnvelopeApplicationFixture {
  replay_bundle_envelope?: {
    kind: string;
    version: number;
    replay_bundle: NonNullable<ReviewedNestedExecutionApplicationFixture['replay_bundle']>;
  };
  review_state_envelope?: {
    kind: string;
    version: number;
    state: NonNullable<ReviewedNestedExecutionApplicationFixture['review_state']>;
  };
  expected_application: {
    diagnostics: DiagnosticFixtureEntry[];
    results: ReviewedNestedExecutionApplicationFixture['expected_results'];
  };
}

interface ReviewedNestedManifestApplicationFixture {
  manifest: ConformanceManifest;
  options: ConformanceManifestReviewOptions;
  executions: Record<string, ConformanceCaseExecution>;
  review_replay_bundle_envelope?: unknown;
  cases?: Array<{
    name: string;
    review_replay_bundle_envelope: unknown;
    expected_state: ConformanceManifestReviewStateFixture['expected_state'];
    expected_application: {
      results: ReviewedNestedExecutionApplicationFixture['expected_results'];
    };
  }>;
  expected_state?: ConformanceManifestReviewStateFixture['expected_state'];
  expected_application?: {
    results: ReviewedNestedExecutionApplicationFixture['expected_results'];
  };
}

interface FamilyContextExplicitReviewDecisionFixture {
  family: string;
  options: {
    family_profiles: Record<string, NamedSuiteReportFixture['family_profile']>;
    require_explicit_contexts: boolean;
    review_decisions: Array<{
      request_id: string;
      action: ReviewDecision['action'];
      context?: {
        family_profile: NamedSuiteReportFixture['family_profile'];
        feature_profile?: {
          backend: string;
          supports_dialects: boolean;
          supported_policies: PolicyReference[];
        };
      };
    }>;
  };
  expected_context: {
    family_profile: NamedSuiteReportFixture['family_profile'];
    feature_profile?: {
      backend: string;
      supports_dialects: boolean;
      supported_policies: PolicyReference[];
    };
  };
  expected_applied_decisions: Array<{
    request_id: string;
    action: ReviewDecision['action'];
    context?: {
      family_profile: NamedSuiteReportFixture['family_profile'];
      feature_profile?: {
        backend: string;
        supports_dialects: boolean;
        supported_policies: PolicyReference[];
      };
    };
  }>;
}

function readFixture<T>(...segments: string[]): T {
  const fixturePath = path.resolve(process.cwd(), '..', 'fixtures', ...segments);

  return JSON.parse(readFileSync(fixturePath, 'utf8')) as T;
}

function diagnosticsFixturePath(role: string): string[] {
  const manifest = readFixture<ConformanceManifest>(
    'conformance',
    'slice-24-manifest',
    'family-feature-profiles.json'
  );
  const entry = conformanceFixturePath(manifest, 'diagnostics', role);

  if (!entry) {
    throw new Error(`missing diagnostics fixture entry for ${role}`);
  }

  return [...entry];
}

function normalizeFamilyPlanContext(raw: {
  family_profile: NamedSuiteReportFixture['family_profile'];
  feature_profile?: {
    backend: string;
    supports_dialects: boolean;
    supported_policies: PolicyReference[];
  };
}): ConformanceFamilyPlanContext {
  return {
    familyProfile: {
      family: raw.family_profile.family,
      supportedDialects: raw.family_profile.supported_dialects,
      supportedPolicies: raw.family_profile.supported_policies
    },
    featureProfile: raw.feature_profile
      ? {
          backend: raw.feature_profile.backend,
          supportsDialects: raw.feature_profile.supports_dialects,
          supportedPolicies: raw.feature_profile.supported_policies
        }
      : undefined
  };
}

function normalizeSuitePlan(raw: {
  suite: ConformanceSuiteDefinition;
  plan: {
    family: string;
    entries: Array<{
      ref: ConformanceCaseRef;
      path: string[];
      run: {
        ref: ConformanceCaseRef;
        requirements: ConformanceCaseRequirements;
        family_profile: NamedSuiteReportFixture['family_profile'];
        feature_profile?: {
          backend: string;
          supports_dialects: boolean;
          supported_policies: PolicyReference[];
        };
      };
    }>;
    missing_roles: string[];
  };
}): NamedConformanceSuitePlan {
  return {
    suite: raw.suite,
    plan: {
      family: raw.plan.family,
      entries: raw.plan.entries.map((entry) => ({
        ref: entry.ref,
        path: entry.path,
        run: {
          ref: entry.run.ref,
          requirements: entry.run.requirements,
          familyProfile: {
            family: entry.run.family_profile.family,
            supportedDialects: entry.run.family_profile.supported_dialects,
            supportedPolicies: entry.run.family_profile.supported_policies
          },
          featureProfile: entry.run.feature_profile
            ? {
                backend: entry.run.feature_profile.backend,
                supportsDialects: entry.run.feature_profile.supports_dialects,
                supportedPolicies: entry.run.feature_profile.supported_policies
              }
            : undefined
        }
      })),
      missingRoles: raw.plan.missing_roles
    }
  };
}

function normalizeSuiteResults(raw: {
  suite: ConformanceSuiteDefinition;
  results: ConformanceCaseResult[];
}): NamedConformanceSuiteResults {
  return {
    suite: raw.suite,
    results: raw.results
  };
}

function normalizeSuiteReportEnvelope(raw: {
  entries: readonly NamedConformanceSuiteReport[];
  summary: ConformanceSuiteSummary;
}): NamedConformanceSuiteReportEnvelope {
  return {
    entries: raw.entries,
    summary: raw.summary
  };
}

function normalizeDiagnostic(
  raw: Diagnostic & {
    requestId?: string;
    request_id?: string;
    action?: ReviewDecision['action'];
    reason?: ReviewDiagnosticReason;
    payloadKind?: 'conformance_family_context';
    payload_kind?: 'conformance_family_context';
    expectedFamily?: string;
    expected_family?: string;
    providedFamily?: string;
    provided_family?: string;
    review?: {
      request_id?: string;
      action?: ReviewDecision['action'];
      reason?: ReviewDiagnosticReason;
      payload_kind?: 'conformance_family_context';
      expected_family?: string;
      provided_family?: string;
    };
  }
): Diagnostic {
  const rawReview = raw.review;
  return {
    severity: raw.severity,
    category: raw.category,
    message: raw.message,
    path: raw.path,
    review:
      rawReview ||
      raw.requestId ||
      raw.request_id ||
      raw.action ||
      raw.reason ||
      raw.payloadKind ||
      raw.payload_kind ||
      raw.expectedFamily ||
      raw.expected_family ||
      raw.providedFamily ||
      raw.provided_family
        ? {
            requestId: rawReview?.request_id ?? raw.requestId ?? raw.request_id,
            action: rawReview?.action ?? raw.action,
            reason: rawReview?.reason ?? raw.reason,
            payloadKind: rawReview?.payload_kind ?? raw.payloadKind ?? raw.payload_kind,
            expectedFamily: rawReview?.expected_family ?? raw.expectedFamily ?? raw.expected_family,
            providedFamily: rawReview?.provided_family ?? raw.providedFamily ?? raw.provided_family
          }
        : undefined
  };
}

function normalizeManifestPlanningOptions(raw: {
  contexts?: Record<string, ConformanceFamilyPlanContext>;
  family_profiles?: Record<string, NamedSuiteReportFixture['family_profile']>;
  require_explicit_contexts?: boolean;
}): ConformanceManifestPlanningOptions {
  return {
    contexts: raw.contexts
      ? Object.fromEntries(
          Object.entries(raw.contexts).map(([family, context]) => [
            family,
            normalizeFamilyPlanContext(context as never)
          ])
        )
      : undefined,
    familyProfiles: raw.family_profiles
      ? Object.fromEntries(
          Object.entries(raw.family_profiles).map(([family, profile]) => [
            family,
            {
              family: profile.family,
              supportedDialects: profile.supported_dialects,
              supportedPolicies: profile.supported_policies
            }
          ])
        )
      : undefined,
    requireExplicitContexts: raw.require_explicit_contexts
  };
}

function normalizeManifestReviewOptions(raw: {
  contexts?: Record<string, ConformanceFamilyPlanContext>;
  family_profiles?: Record<string, NamedSuiteReportFixture['family_profile']>;
  require_explicit_contexts?: boolean;
  interactive?: boolean;
  review_decisions?: Array<{
    request_id: string;
    action: ReviewDecision['action'];
    context?: {
      family_profile: NamedSuiteReportFixture['family_profile'];
      feature_profile?: {
        backend: string;
        supports_dialects: boolean;
        supported_policies: PolicyReference[];
      };
    };
  }>;
  review_replay_context?: {
    surface: 'conformance_manifest';
    families: string[];
    require_explicit_contexts: boolean;
  };
  review_replay_bundle?: {
    replay_context: {
      surface: 'conformance_manifest';
      families: string[];
      require_explicit_contexts: boolean;
    };
    decisions: Array<{
      request_id: string;
      action: ReviewDecision['action'];
      context?: {
        family_profile: NamedSuiteReportFixture['family_profile'];
        feature_profile?: {
          backend: string;
          supports_dialects: boolean;
          supported_policies: PolicyReference[];
        };
      };
    }>;
    reviewed_nested_executions?: ReviewedNestedExecutionFixture['execution'][];
  };
}): ConformanceManifestReviewOptions {
  return {
    ...normalizeManifestPlanningOptions(raw),
    interactive: raw.interactive,
    reviewDecisions: raw.review_decisions?.map((decision) => ({
      requestId: decision.request_id,
      action: decision.action,
      context: decision.context ? normalizeFamilyPlanContext(decision.context) : undefined
    })),
    reviewReplayContext: raw.review_replay_context
      ? normalizeReviewReplayContext(raw.review_replay_context)
      : undefined,
    reviewReplayBundle: raw.review_replay_bundle
      ? {
          replayContext: normalizeReviewReplayContext(raw.review_replay_bundle.replay_context),
          decisions: raw.review_replay_bundle.decisions.map((decision) =>
            normalizeReviewDecision(decision)
          ),
          reviewedNestedExecutions: raw.review_replay_bundle.reviewed_nested_executions?.map(
            (execution) => normalizeReviewedNestedExecution(execution)
          )
        }
      : undefined
  };
}

function normalizeManifestReport(raw: {
  report: {
    entries: readonly NamedConformanceSuiteReport[];
    summary: ConformanceSuiteSummary;
  };
  diagnostics: Diagnostic[];
}): ConformanceManifestReport {
  return {
    report: normalizeSuiteReportEnvelope(raw.report),
    diagnostics: raw.diagnostics.map((diagnostic) => normalizeDiagnostic(diagnostic))
  };
}

function normalizeReviewRequest(raw: {
  id: string;
  kind: ReviewRequest['kind'];
  family: string;
  message: string;
  blocking: boolean;
  proposed_context?: {
    family_profile: NamedSuiteReportFixture['family_profile'];
    feature_profile?: {
      backend: string;
      supports_dialects: boolean;
      supported_policies: PolicyReference[];
    };
  };
  delegated_group?: ProjectedChildReviewGroupsFixture['expected_groups'][number];
  action_offers: Array<{
    action: ReviewActionOffer['action'];
    requires_context: boolean;
    payload_kind?: ReviewActionOffer['payloadKind'];
  }>;
  default_action?: ReviewRequest['defaultAction'];
}): ReviewRequest {
  return {
    id: raw.id,
    kind: raw.kind,
    family: raw.family,
    message: raw.message,
    blocking: raw.blocking,
    proposedContext: raw.proposed_context
      ? normalizeFamilyPlanContext(raw.proposed_context)
      : undefined,
    delegatedGroup: raw.delegated_group
      ? normalizeProjectedChildReviewGroup(raw.delegated_group)
      : undefined,
    actionOffers: raw.action_offers.map((offer) => ({
      action: offer.action,
      requiresContext: offer.requires_context,
      payloadKind: offer.payload_kind
    })),
    defaultAction: raw.default_action
  };
}

function normalizeReviewDecision(raw: {
  request_id: string;
  action: ReviewDecision['action'];
  context?: {
    family_profile: NamedSuiteReportFixture['family_profile'];
    feature_profile?: {
      backend: string;
      supports_dialects: boolean;
      supported_policies: PolicyReference[];
    };
  };
}): ReviewDecision {
  return {
    requestId: raw.request_id,
    action: raw.action,
    context: raw.context ? normalizeFamilyPlanContext(raw.context) : undefined
  };
}

function normalizeReviewHostHints(raw: {
  interactive: boolean;
  require_explicit_contexts: boolean;
}): ReviewHostHints {
  return {
    interactive: raw.interactive,
    requireExplicitContexts: raw.require_explicit_contexts
  };
}

function normalizeReviewReplayContext(raw: {
  surface: 'conformance_manifest';
  families: string[];
  require_explicit_contexts: boolean;
}): ReviewReplayContext {
  return {
    surface: raw.surface,
    families: raw.families,
    requireExplicitContexts: raw.require_explicit_contexts
  };
}

function normalizeReviewReplayBundleEnvelope(raw: {
  kind: ReviewReplayBundleEnvelope['kind'];
  version: number;
  replay_bundle: {
    replay_context: {
      surface: 'conformance_manifest';
      families: string[];
      require_explicit_contexts: boolean;
    };
    decisions: ReviewDecisionFixture[];
    reviewed_nested_executions?: ReviewedNestedExecutionFixture['execution'][];
  };
}): ReviewReplayBundleEnvelope {
  return {
    kind: raw.kind,
    version: raw.version as typeof REVIEW_TRANSPORT_VERSION,
    replayBundle: {
      replayContext: normalizeReviewReplayContext(raw.replay_bundle.replay_context),
      decisions: raw.replay_bundle.decisions.map((decision) => normalizeReviewDecision(decision)),
      ...(raw.replay_bundle.reviewed_nested_executions
        ? {
            reviewedNestedExecutions: raw.replay_bundle.reviewed_nested_executions.map(
              (execution) => normalizeReviewedNestedExecution(execution)
            )
          }
        : {})
    }
  };
}

function normalizeReviewStateEnvelope(raw: {
  kind: ConformanceManifestReviewStateEnvelope['kind'];
  version: number;
  state: ConformanceManifestReviewStateFixture['expected_state'];
}): ConformanceManifestReviewStateEnvelope {
  return {
    kind: raw.kind,
    version: raw.version as typeof REVIEW_TRANSPORT_VERSION,
    state: normalizeManifestReviewState(raw.state as never)
  };
}

function normalizeManifestReviewState(raw: {
  report: {
    entries: readonly NamedConformanceSuiteReport[];
    summary: ConformanceSuiteSummary;
  };
  diagnostics: Diagnostic[];
  requests: Array<{
    id: string;
    kind: ReviewRequest['kind'];
    family: string;
    message: string;
    blocking: boolean;
    action_offers: Array<{
      action: ReviewActionOffer['action'];
      requires_context: boolean;
      payload_kind?: ReviewActionOffer['payloadKind'];
    }>;
    default_action?: ReviewRequest['defaultAction'];
  }>;
  applied_decisions: Array<{
    request_id: string;
    action: ReviewDecision['action'];
  }>;
  host_hints: {
    interactive: boolean;
    require_explicit_contexts: boolean;
  };
  replay_context: {
    surface: 'conformance_manifest';
    families: string[];
    require_explicit_contexts: boolean;
  };
  reviewed_nested_executions?: ReviewedNestedExecutionFixture['execution'][];
}): ConformanceManifestReviewState {
  return {
    report: normalizeSuiteReportEnvelope(raw.report),
    diagnostics: raw.diagnostics.map((diagnostic) => normalizeDiagnostic(diagnostic)),
    requests: raw.requests.map((request) => normalizeReviewRequest(request)),
    appliedDecisions: raw.applied_decisions.map((decision) => normalizeReviewDecision(decision)),
    hostHints: normalizeReviewHostHints(raw.host_hints),
    replayContext: normalizeReviewReplayContext(raw.replay_context),
    ...(raw.reviewed_nested_executions
      ? {
          reviewedNestedExecutions: raw.reviewed_nested_executions.map((execution) =>
            normalizeReviewedNestedExecution(execution)
          )
        }
      : {})
  };
}

function normalizeReviewedNestedExecution(
  raw: ReviewedNestedExecutionFixture['execution']
): ReviewedNestedExecution {
  return {
    family: raw.family,
    reviewState: {
      requests: raw.review_state.requests.map((request) => normalizeReviewRequest(request)),
      acceptedGroups: raw.review_state.accepted_groups.map((group) =>
        normalizeProjectedChildReviewGroup(group)
      ),
      appliedDecisions: raw.review_state.applied_decisions.map((decision) =>
        normalizeReviewDecision(decision)
      ),
      diagnostics: raw.review_state.diagnostics.map((diagnostic) => normalizeDiagnostic(diagnostic))
    },
    appliedChildren: raw.applied_children.map((entry) => ({
      operationId: entry.operation_id,
      output: entry.output
    }))
  };
}

function reviewedNestedExecutionCallbacks(
  execution: ReviewedNestedExecution,
  expectedOutput: string
) {
  return {
    mergeParent: () => ({
      ok: true as const,
      diagnostics: [],
      output: `${execution.family}-merged-parent`,
      policies: []
    }),
    discoverOperations: () => ({
      ok: true as const,
      diagnostics: [],
      operations: execution.reviewState.acceptedGroups.map((group) => ({
        operationId: group.childOperationId,
        parentOperationId: group.parentOperationId,
        requestedStrategy: 'delegate_child_surface' as const,
        languageChain:
          execution.family === 'markdown' ? ['markdown', 'typescript'] : ['ruby', 'ruby'],
        surface: {
          surfaceKind: execution.family === 'markdown' ? 'fenced_code_block' : 'yard_example',
          effectiveLanguage: execution.family === 'markdown' ? 'typescript' : 'ruby',
          address: group.delegatedRuntimeSurfacePath,
          owner: {
            kind: 'owned_region' as const,
            address: execution.family === 'markdown' ? '/code_fence/0' : '/yard_example/1'
          },
          reconstructionStrategy: 'portable_write',
          metadata: { family: execution.family === 'markdown' ? 'typescript' : 'ruby' }
        }
      }))
    }),
    applyResolvedOutputs: (
      _mergedOutput: string,
      _operations: readonly DelegatedChildOperation[],
      _applyPlan: unknown,
      appliedChildren: readonly { operationId: string; output: string }[]
    ) => {
      expect(appliedChildren).toEqual(execution.appliedChildren);
      return {
        ok: true as const,
        diagnostics: [],
        output: expectedOutput,
        policies: []
      };
    }
  };
}

function normalizeSurfaceOwnerRef(raw: {
  kind: 'structural_owner' | 'owned_region' | 'parent_surface';
  address: string;
}): SurfaceOwnerRef {
  return {
    kind: raw.kind,
    address: raw.address
  };
}

function normalizeSurfaceSpan(raw?: {
  start_line: number;
  end_line: number;
}): SurfaceSpan | undefined {
  if (!raw) {
    return undefined;
  }

  return {
    startLine: raw.start_line,
    endLine: raw.end_line
  };
}

function normalizeDiscoveredSurface(raw: SurfaceOwnershipFixture['surface']): DiscoveredSurface {
  return {
    surfaceKind: raw.surface_kind,
    declaredLanguage: raw.declared_language,
    effectiveLanguage: raw.effective_language,
    address: raw.address,
    parentAddress: raw.parent_address,
    span: normalizeSurfaceSpan(raw.span),
    owner: normalizeSurfaceOwnerRef(raw.owner),
    reconstructionStrategy: raw.reconstruction_strategy,
    metadata: raw.metadata
  };
}

function normalizeDelegatedChildOperation(
  raw: DelegatedChildOperationFixture['operation']
): DelegatedChildOperation {
  return {
    operationId: raw.operation_id,
    parentOperationId: raw.parent_operation_id,
    requestedStrategy: raw.requested_strategy,
    languageChain: raw.language_chain,
    surface: normalizeDiscoveredSurface(raw.surface)
  };
}

function normalizeStructuredEditStructureProfile(
  raw: StructuredEditStructureProfileFixture['cases'][number]['profile']
): StructuredEditStructureProfile {
  return {
    ownerScope: raw.owner_scope,
    ownerSelector: raw.owner_selector,
    ownerSelectorFamily: raw.owner_selector_family,
    knownOwnerSelector: raw.known_owner_selector,
    supportedCommentRegions: raw.supported_comment_regions,
    metadata: raw.metadata
  };
}

function normalizeStructuredEditSelectionProfile(
  raw: StructuredEditSelectionProfileFixture['cases'][number]['profile']
): StructuredEditSelectionProfile {
  return {
    ownerScope: raw.owner_scope,
    ownerSelector: raw.owner_selector,
    ownerSelectorFamily: raw.owner_selector_family,
    selectorKind: raw.selector_kind,
    selectionIntent: raw.selection_intent,
    selectionIntentFamily: raw.selection_intent_family,
    knownSelectionIntent: raw.known_selection_intent,
    commentRegion: raw.comment_region ?? undefined,
    includeTrailingGap: raw.include_trailing_gap,
    commentAnchored: raw.comment_anchored,
    metadata: raw.metadata
  };
}

function normalizeStructuredEditMatchProfile(
  raw: StructuredEditMatchProfileFixture['cases'][number]['profile']
): StructuredEditMatchProfile {
  return {
    startBoundary: raw.start_boundary,
    startBoundaryFamily: raw.start_boundary_family,
    knownStartBoundary: raw.known_start_boundary,
    endBoundary: raw.end_boundary,
    endBoundaryFamily: raw.end_boundary_family,
    knownEndBoundary: raw.known_end_boundary,
    payloadKind: raw.payload_kind,
    payloadFamily: raw.payload_family,
    knownPayloadKind: raw.known_payload_kind,
    commentAnchored: raw.comment_anchored,
    trailingGapExtended: raw.trailing_gap_extended,
    metadata: raw.metadata
  };
}

function normalizeStructuredEditOperationProfile(
  raw: StructuredEditOperationProfileFixture['cases'][number]['profile']
): StructuredEditOperationProfile {
  return {
    operationKind: raw.operation_kind,
    operationFamily: raw.operation_family,
    knownOperationKind: raw.known_operation_kind,
    sourceRequirement: raw.source_requirement,
    destinationRequirement: raw.destination_requirement,
    replacementSource: raw.replacement_source,
    capturesSourceText: raw.captures_source_text,
    supportsIfMissing: raw.supports_if_missing,
    metadata: raw.metadata
  };
}

function normalizeStructuredEditDestinationProfile(
  raw: StructuredEditDestinationProfileFixture['cases'][number]['profile']
): StructuredEditDestinationProfile {
  return {
    resolutionKind: raw.resolution_kind,
    resolutionSource: raw.resolution_source,
    anchorBoundary: raw.anchor_boundary,
    resolutionFamily: raw.resolution_family,
    resolutionSourceFamily: raw.resolution_source_family,
    anchorBoundaryFamily: raw.anchor_boundary_family,
    knownResolutionKind: raw.known_resolution_kind,
    knownResolutionSource: raw.known_resolution_source,
    knownAnchorBoundary: raw.known_anchor_boundary,
    usedIfMissing: raw.used_if_missing,
    metadata: raw.metadata
  };
}

function normalizeStructuredEditRequest(
  raw: StructuredEditRequestFixture['cases'][number]['request']
): StructuredEditRequest {
  return {
    operationKind: raw.operation_kind,
    content: raw.content,
    sourceLabel: raw.source_label,
    targetSelector: raw.target_selector ?? undefined,
    targetSelectorFamily: raw.target_selector_family ?? undefined,
    targetSelection: raw.target_selection
      ? normalizeStructuredEditTargetSelection(raw.target_selection)
      : undefined,
    targetMatch: raw.target_match
      ? normalizeStructuredEditTargetMatch(raw.target_match)
      : undefined,
    destinationSelector: raw.destination_selector ?? undefined,
    destinationSelectorFamily: raw.destination_selector_family ?? undefined,
    payloadText: raw.payload_text ?? undefined,
    ifMissing: raw.if_missing ?? undefined,
    callableDestination: raw.callable_destination
      ? {
          strategyKind: raw.callable_destination.strategy_kind,
          anchorText: raw.callable_destination.anchor_text,
          anchorBoundary: raw.callable_destination.anchor_boundary,
          anchorBoundaryFamily: raw.callable_destination.anchor_boundary_family ?? undefined,
          knownAnchorBoundary: raw.callable_destination.known_anchor_boundary,
          metadata: raw.callable_destination.metadata
        }
      : undefined,
    metadata: raw.metadata
  };
}

function normalizeStructuredEditTargetSelection(
  raw: NonNullable<StructuredEditRequestFixture['cases'][number]['request']['target_selection']>
): StructuredEditTargetSelection {
  return {
    selectorKind: raw.selector_kind,
    selectionIntent: raw.selection_intent,
    selectionIntentFamily: raw.selection_intent_family ?? undefined,
    knownSelectionIntent: raw.known_selection_intent,
    commentRegion: raw.comment_region ?? undefined,
    includeTrailingGap: raw.include_trailing_gap,
    commentAnchored: raw.comment_anchored,
    metadata: raw.metadata
  };
}

function normalizeStructuredEditTargetMatch(
  raw: NonNullable<StructuredEditRequestFixture['cases'][number]['request']['target_match']>
): StructuredEditTargetMatch {
  return {
    startBoundary: raw.start_boundary,
    startBoundaryFamily: raw.start_boundary_family ?? undefined,
    knownStartBoundary: raw.known_start_boundary,
    endBoundary: raw.end_boundary,
    endBoundaryFamily: raw.end_boundary_family ?? undefined,
    knownEndBoundary: raw.known_end_boundary,
    payloadKind: raw.payload_kind,
    payloadFamily: raw.payload_family ?? undefined,
    knownPayloadKind: raw.known_payload_kind,
    commentAnchored: raw.comment_anchored,
    trailingGapExtended: raw.trailing_gap_extended,
    metadata: raw.metadata
  };
}

function normalizeStructuredEditResult(
  raw: StructuredEditResultFixture['cases'][number]['result']
): StructuredEditResult {
  return {
    operationKind: raw.operation_kind,
    updatedContent: raw.updated_content,
    changed: raw.changed,
    capturedText: raw.captured_text ?? undefined,
    matchCount: raw.match_count ?? undefined,
    operationProfile: normalizeStructuredEditOperationProfile(raw.operation_profile),
    destinationProfile: raw.destination_profile
      ? normalizeStructuredEditDestinationProfile(raw.destination_profile)
      : undefined,
    metadata: raw.metadata
  };
}

function normalizeStructuredEditApplication(
  raw: StructuredEditApplicationFixture['cases'][number]['application']
): StructuredEditApplication {
  return {
    request: normalizeStructuredEditRequest(raw.request),
    result: normalizeStructuredEditResult(raw.result),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditApplicationEnvelope(
  raw: StructuredEditApplicationEnvelopeFixture['expected_envelope']
): StructuredEditApplicationEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    application: normalizeStructuredEditApplication(raw.application)
  };
}

function normalizeStructuredEditRequestEnvelope(
  raw: StructuredEditRequestEnvelopeFixture['expected_envelope']
): StructuredEditRequestEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    profile_id: raw.profile_id,
    minimum_profile_status: raw.minimum_profile_status,
    promotion_policy_id: raw.promotion_policy_id,
    request: normalizeStructuredEditRequest(raw.request)
  };
}

function normalizeStructuredEditExecutionReport(
  raw: StructuredEditExecutionReportFixture['cases'][number]['report']
): StructuredEditExecutionReport {
  return {
    application: normalizeStructuredEditApplication(raw.application),
    providerFamily: raw.provider_family,
    providerBackend: raw.provider_backend ?? undefined,
    active_profile: raw.active_profile,
    profile_promotion_evaluation: raw.profile_promotion_evaluation,
    profile_selection_decision: raw.profile_selection_decision,
    profile_blocking_reasons: raw.profile_blocking_reasons,
    diagnostics: raw.diagnostics.map((diagnostic) => normalizeDiagnostic(diagnostic)),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionRequest(
  raw: StructuredEditProviderExecutionRequestFixture['cases'][number]['execution_request']
): StructuredEditProviderExecutionRequest {
  return {
    request: normalizeStructuredEditRequest(raw.request),
    providerFamily: raw.provider_family,
    providerBackend: raw.provider_backend ?? undefined,
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionApplication(
  raw: StructuredEditProviderExecutionApplicationFixture['cases'][number]['application']
): StructuredEditProviderExecutionApplication {
  return {
    executionRequest: normalizeStructuredEditProviderExecutionRequest(raw.execution_request),
    report: normalizeStructuredEditExecutionReport(raw.report),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionDispatch(
  raw: StructuredEditProviderExecutionDispatchFixture['cases'][number]['dispatch']
): StructuredEditProviderExecutionDispatch {
  return {
    executionRequest: normalizeStructuredEditProviderExecutionRequest(raw.execution_request),
    resolvedProviderFamily: raw.resolved_provider_family,
    resolvedProviderBackend: raw.resolved_provider_backend,
    executorLabel: raw.executor_label,
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionDispatchEnvelope(
  raw: StructuredEditProviderExecutionDispatchEnvelopeFixture['expected_envelope']
): StructuredEditProviderExecutionDispatchEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    providerExecutionDispatch: normalizeStructuredEditProviderExecutionDispatch(
      raw.provider_execution_dispatch
    )
  };
}

function normalizeStructuredEditProviderExecutionOutcome(
  raw: StructuredEditProviderExecutionOutcomeFixture['cases'][number]['outcome']
): StructuredEditProviderExecutionOutcome {
  return {
    dispatch: normalizeStructuredEditProviderExecutionDispatch(raw.dispatch),
    application: normalizeStructuredEditProviderExecutionApplication(raw.application),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionOutcomeEnvelope(
  raw: StructuredEditProviderExecutionOutcomeEnvelopeFixture['expected_envelope']
): StructuredEditProviderExecutionOutcomeEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    providerExecutionOutcome: normalizeStructuredEditProviderExecutionOutcome(
      raw.provider_execution_outcome
    )
  };
}

function normalizeStructuredEditProviderBatchExecutionOutcome(
  raw: StructuredEditProviderBatchExecutionOutcomeFixture['cases'][number]['batch_outcome']
): StructuredEditProviderBatchExecutionOutcome {
  return {
    outcomes: raw.outcomes.map((entry) => normalizeStructuredEditProviderExecutionOutcome(entry)),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionOutcomeEnvelope(
  raw: StructuredEditProviderBatchExecutionOutcomeEnvelopeFixture['expected_envelope']
): StructuredEditProviderBatchExecutionOutcomeEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    batchOutcome: normalizeStructuredEditProviderBatchExecutionOutcome(raw.batch_outcome)
  };
}

function normalizeStructuredEditProviderExecutionProvenance(
  raw: StructuredEditProviderExecutionProvenanceFixture['cases'][number]['provenance']
): StructuredEditProviderExecutionProvenance {
  return {
    dispatch: normalizeStructuredEditProviderExecutionDispatch(raw.dispatch),
    outcome: normalizeStructuredEditProviderExecutionOutcome(raw.outcome),
    diagnostics: raw.diagnostics.map((entry) => normalizeDiagnostic(entry)),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionProvenanceEnvelope(
  raw: StructuredEditProviderExecutionProvenanceEnvelopeFixture['expected_envelope']
): StructuredEditProviderExecutionProvenanceEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    provenance: normalizeStructuredEditProviderExecutionProvenance(raw.provenance)
  };
}

function normalizeStructuredEditProviderBatchExecutionProvenance(
  raw: StructuredEditProviderBatchExecutionProvenanceFixture['cases'][number]['batch_provenance']
): StructuredEditProviderBatchExecutionProvenance {
  return {
    provenances: raw.provenances.map((entry) =>
      normalizeStructuredEditProviderExecutionProvenance(entry)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionProvenanceEnvelope(
  raw: StructuredEditProviderBatchExecutionProvenanceEnvelopeFixture['expected_envelope']
): StructuredEditProviderBatchExecutionProvenanceEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    batchProvenance: normalizeStructuredEditProviderBatchExecutionProvenance(raw.batch_provenance)
  };
}

function normalizeStructuredEditProviderExecutionReplayBundle(
  raw: StructuredEditProviderExecutionReplayBundleFixture['cases'][number]['replay_bundle']
): StructuredEditProviderExecutionReplayBundle {
  return {
    executionRequest: normalizeStructuredEditProviderExecutionRequest(raw.execution_request),
    provenance: normalizeStructuredEditProviderExecutionProvenance(raw.provenance),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionReplayBundleEnvelope(
  raw: StructuredEditProviderExecutionReplayBundleEnvelopeFixture['expected_envelope']
): StructuredEditProviderExecutionReplayBundleEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    replayBundle: normalizeStructuredEditProviderExecutionReplayBundle(raw.replay_bundle)
  };
}

function normalizeStructuredEditProviderBatchExecutionReplayBundle(
  raw: StructuredEditProviderBatchExecutionReplayBundleFixture['cases'][number]['batch_replay_bundle']
): StructuredEditProviderBatchExecutionReplayBundle {
  return {
    replayBundles: raw.replay_bundles.map((entry) =>
      normalizeStructuredEditProviderExecutionReplayBundle(entry)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionReplayBundleEnvelope(
  raw: StructuredEditProviderBatchExecutionReplayBundleEnvelopeFixture['expected_envelope']
): StructuredEditProviderBatchExecutionReplayBundleEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    batchReplayBundle: normalizeStructuredEditProviderBatchExecutionReplayBundle(
      raw.batch_replay_bundle
    )
  };
}

function normalizeStructuredEditProviderExecutorProfile(
  raw: StructuredEditProviderExecutorProfileFixture['cases'][number]['executor_profile']
): StructuredEditProviderExecutorProfile {
  return {
    providerFamily: raw.provider_family,
    providerBackend: raw.provider_backend,
    executorLabel: raw.executor_label,
    structureProfile: normalizeStructuredEditStructureProfile(raw.structure_profile),
    selectionProfile: normalizeStructuredEditSelectionProfile(raw.selection_profile),
    matchProfile: normalizeStructuredEditMatchProfile(raw.match_profile),
    operationProfiles: raw.operation_profiles.map((entry) =>
      normalizeStructuredEditOperationProfile(entry)
    ),
    destinationProfile: normalizeStructuredEditDestinationProfile(raw.destination_profile),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutorProfileEnvelope(
  raw: StructuredEditProviderExecutorProfileEnvelopeFixture['expected_envelope']
): StructuredEditProviderExecutorProfileEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    executorProfile: normalizeStructuredEditProviderExecutorProfile(raw.executor_profile)
  };
}

function normalizeStructuredEditProviderExecutorRegistry(
  raw: StructuredEditProviderExecutorRegistryFixture['cases'][number]['executor_registry']
): StructuredEditProviderExecutorRegistry {
  return {
    executorProfiles: raw.executor_profiles.map((entry) =>
      normalizeStructuredEditProviderExecutorProfile(entry)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutorRegistryEnvelope(
  raw: StructuredEditProviderExecutorRegistryEnvelopeFixture['expected_envelope']
): StructuredEditProviderExecutorRegistryEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    executorRegistry: normalizeStructuredEditProviderExecutorRegistry(raw.executor_registry)
  };
}

function normalizeStructuredEditProviderExecutorSelectionPolicy(
  raw: StructuredEditProviderExecutorSelectionPolicyFixture['cases'][number]['selection_policy']
): StructuredEditProviderExecutorSelectionPolicy {
  return {
    providerFamily: raw.provider_family,
    selectionMode: raw.selection_mode,
    allowRegistryFallback: raw.allow_registry_fallback,
    ...(raw.provider_backend !== undefined ? { providerBackend: raw.provider_backend } : {}),
    ...(raw.executor_label !== undefined ? { executorLabel: raw.executor_label } : {}),
    ...(raw.metadata !== undefined ? { metadata: raw.metadata } : {})
  };
}

function normalizeStructuredEditProviderExecutorSelectionPolicyEnvelope(
  raw: StructuredEditProviderExecutorSelectionPolicyEnvelopeFixture['expected_envelope']
): StructuredEditProviderExecutorSelectionPolicyEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    selectionPolicy: normalizeStructuredEditProviderExecutorSelectionPolicy(raw.selection_policy)
  };
}

function normalizeStructuredEditProviderExecutorResolution(
  raw: StructuredEditProviderExecutorResolutionFixture['cases'][number]['executor_resolution']
): StructuredEditProviderExecutorResolution {
  return {
    executorRegistry: normalizeStructuredEditProviderExecutorRegistry(raw.executor_registry),
    selectionPolicy: normalizeStructuredEditProviderExecutorSelectionPolicy(raw.selection_policy),
    selectedExecutorProfile: normalizeStructuredEditProviderExecutorProfile(
      raw.selected_executor_profile
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutorResolutionEnvelope(
  raw: StructuredEditProviderExecutorResolutionEnvelopeFixture['expected_envelope']
): StructuredEditProviderExecutorResolutionEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    executorResolution: normalizeStructuredEditProviderExecutorResolution(raw.executor_resolution)
  };
}

function normalizeStructuredEditProviderExecutionPlan(
  raw: StructuredEditProviderExecutionPlanFixture['cases'][number]['execution_plan']
): StructuredEditProviderExecutionPlan {
  return {
    executionRequest: normalizeStructuredEditProviderExecutionRequest(raw.execution_request),
    executorResolution: normalizeStructuredEditProviderExecutorResolution(raw.executor_resolution),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionHandoff(
  raw: StructuredEditProviderExecutionHandoffFixture['cases'][number]['execution_handoff']
): StructuredEditProviderExecutionHandoff {
  return {
    executionPlan: normalizeStructuredEditProviderExecutionPlan(raw.execution_plan),
    executionDispatch: normalizeStructuredEditProviderExecutionDispatch(raw.execution_dispatch),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionHandoffEnvelope(
  raw: StructuredEditProviderExecutionHandoffEnvelopeFixture['expected_envelope']
): StructuredEditProviderExecutionHandoffEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    executionHandoff: normalizeStructuredEditProviderExecutionHandoff(raw.execution_handoff)
  };
}

function normalizeStructuredEditProviderExecutionInvocation(
  raw: StructuredEditProviderExecutionInvocationFixture['cases'][number]['execution_invocation']
): StructuredEditProviderExecutionInvocation {
  return {
    executionHandoff: normalizeStructuredEditProviderExecutionHandoff(raw.execution_handoff),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionInvocationEnvelope(
  raw: StructuredEditProviderExecutionInvocationEnvelopeFixture['expected_envelope']
): StructuredEditProviderExecutionInvocationEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    executionInvocation: normalizeStructuredEditProviderExecutionInvocation(
      raw.execution_invocation
    )
  };
}

function normalizeStructuredEditProviderBatchExecutionInvocation(
  raw: StructuredEditProviderBatchExecutionInvocationFixture['cases'][number]['batch_execution_invocation']
): StructuredEditProviderBatchExecutionInvocation {
  return {
    invocations: raw.invocations.map((invocation) =>
      normalizeStructuredEditProviderExecutionInvocation(invocation)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionInvocationEnvelope(
  raw: StructuredEditProviderBatchExecutionInvocationEnvelopeFixture['expected_envelope']
): StructuredEditProviderBatchExecutionInvocationEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    batchExecutionInvocation: normalizeStructuredEditProviderBatchExecutionInvocation(
      raw.batch_execution_invocation
    )
  };
}

function normalizeStructuredEditProviderExecutionRunResult(
  raw: StructuredEditProviderExecutionRunResultFixture['cases'][number]['execution_run_result']
): StructuredEditProviderExecutionRunResult {
  return {
    executionInvocation: normalizeStructuredEditProviderExecutionInvocation(
      raw.execution_invocation
    ),
    outcome: normalizeStructuredEditProviderExecutionOutcome(raw.outcome),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionRunResultEnvelope(
  raw: StructuredEditProviderExecutionRunResultEnvelopeFixture['expected_envelope']
): StructuredEditProviderExecutionRunResultEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    executionRunResult: normalizeStructuredEditProviderExecutionRunResult(raw.execution_run_result)
  };
}

function normalizeStructuredEditProviderBatchExecutionRunResult(
  raw: StructuredEditProviderBatchExecutionRunResultFixture['cases'][number]['batch_execution_run_result']
): StructuredEditProviderBatchExecutionRunResult {
  return {
    runResults: raw.run_results.map((runResult) =>
      normalizeStructuredEditProviderExecutionRunResult(runResult)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionRunResultEnvelope(
  raw: StructuredEditProviderBatchExecutionRunResultEnvelopeFixture['expected_envelope']
): StructuredEditProviderBatchExecutionRunResultEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    batchExecutionRunResult: normalizeStructuredEditProviderBatchExecutionRunResult(
      raw.batch_execution_run_result
    )
  };
}

function normalizeStructuredEditProviderExecutionReceipt(
  raw: StructuredEditProviderExecutionReceiptFixture['cases'][number]['execution_receipt']
): StructuredEditProviderExecutionReceipt {
  return {
    runResult: normalizeStructuredEditProviderExecutionRunResult(raw.run_result),
    provenance: raw.provenance
      ? normalizeStructuredEditProviderExecutionProvenance(raw.provenance)
      : undefined,
    replayBundle: raw.replay_bundle
      ? normalizeStructuredEditProviderExecutionReplayBundle(raw.replay_bundle)
      : undefined,
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionReceiptEnvelope(
  raw: StructuredEditProviderExecutionReceiptEnvelopeFixture['expected_envelope']
): StructuredEditProviderExecutionReceiptEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    executionReceipt: normalizeStructuredEditProviderExecutionReceipt(raw.execution_receipt)
  };
}

function normalizeStructuredEditProviderBatchExecutionReceipt(
  raw: StructuredEditProviderBatchExecutionReceiptFixture['cases'][number]['batch_execution_receipt']
): StructuredEditProviderBatchExecutionReceipt {
  return {
    receipts: raw.receipts.map((receipt) =>
      normalizeStructuredEditProviderExecutionReceipt(receipt)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptEnvelope(
  raw: StructuredEditProviderBatchExecutionReceiptEnvelopeFixture['expected_envelope']
): StructuredEditProviderBatchExecutionReceiptEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    batchExecutionReceipt: normalizeStructuredEditProviderBatchExecutionReceipt(
      raw.batch_execution_receipt
    )
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayRequest(
  raw: StructuredEditProviderExecutionReceiptReplayRequestFixture['cases'][number]['receipt_replay_request']
): StructuredEditProviderExecutionReceiptReplayRequest {
  return {
    executionReceipt: normalizeStructuredEditProviderExecutionReceipt(raw.execution_receipt),
    replayMode: raw.replay_mode,
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayRequestEnvelope(
  raw: StructuredEditProviderExecutionReceiptReplayRequestEnvelopeFixture['expected_envelope']
): StructuredEditProviderExecutionReceiptReplayRequestEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    receiptReplayRequest: normalizeStructuredEditProviderExecutionReceiptReplayRequest(
      raw.receipt_replay_request
    )
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayRequest(
  raw: StructuredEditProviderBatchExecutionReceiptReplayRequestFixture['cases'][number]['batch_receipt_replay_request']
): StructuredEditProviderBatchExecutionReceiptReplayRequest {
  return {
    requests: raw.requests.map((request) =>
      normalizeStructuredEditProviderExecutionReceiptReplayRequest(request)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayRequestEnvelope(
  raw: StructuredEditProviderBatchExecutionReceiptReplayRequestEnvelopeFixture['expected_envelope']
): StructuredEditProviderBatchExecutionReceiptReplayRequestEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    batchReceiptReplayRequest: normalizeStructuredEditProviderBatchExecutionReceiptReplayRequest(
      raw.batch_receipt_replay_request
    )
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayApplication(
  raw: StructuredEditProviderExecutionReceiptReplayApplicationFixture['cases'][number]['receipt_replay_application']
): StructuredEditProviderExecutionReceiptReplayApplication {
  return {
    receiptReplayRequest: normalizeStructuredEditProviderExecutionReceiptReplayRequest(
      raw.receipt_replay_request
    ),
    runResult: normalizeStructuredEditProviderExecutionRunResult(raw.run_result),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayApplicationEnvelope(
  raw: StructuredEditProviderExecutionReceiptReplayApplicationEnvelopeFixture['expected_envelope']
): StructuredEditProviderExecutionReceiptReplayApplicationEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    receiptReplayApplication: normalizeStructuredEditProviderExecutionReceiptReplayApplication(
      raw.receipt_replay_application
    )
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayApplication(
  raw: StructuredEditProviderBatchExecutionReceiptReplayApplicationFixture['cases'][number]['batch_receipt_replay_application']
): StructuredEditProviderBatchExecutionReceiptReplayApplication {
  return {
    applications: raw.applications.map((application) =>
      normalizeStructuredEditProviderExecutionReceiptReplayApplication(application)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayApplicationEnvelope(
  raw: StructuredEditProviderBatchExecutionReceiptReplayApplicationEnvelopeFixture['expected_envelope']
): StructuredEditProviderBatchExecutionReceiptReplayApplicationEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    batchReceiptReplayApplication:
      normalizeStructuredEditProviderBatchExecutionReceiptReplayApplication(
        raw.batch_receipt_replay_application
      )
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplaySession(
  raw: StructuredEditProviderExecutionReceiptReplaySessionFixture['cases'][number]['receipt_replay_session']
): StructuredEditProviderExecutionReceiptReplaySession {
  return {
    receiptReplayApplication: normalizeStructuredEditProviderExecutionReceiptReplayApplication(
      raw.receipt_replay_application
    ),
    executionReceipt: normalizeStructuredEditProviderExecutionReceipt(raw.execution_receipt),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplaySessionEnvelope(
  raw: StructuredEditProviderExecutionReceiptReplaySessionEnvelopeFixture['expected_envelope']
): StructuredEditProviderExecutionReceiptReplaySessionEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    receiptReplaySession: normalizeStructuredEditProviderExecutionReceiptReplaySession(
      raw.receipt_replay_session
    )
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplaySession(
  raw: StructuredEditProviderBatchExecutionReceiptReplaySessionFixture['cases'][number]['batch_receipt_replay_session']
): StructuredEditProviderBatchExecutionReceiptReplaySession {
  return {
    sessions: raw.sessions.map((session) =>
      normalizeStructuredEditProviderExecutionReceiptReplaySession(session)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplaySessionEnvelope(
  raw: StructuredEditProviderBatchExecutionReceiptReplaySessionEnvelopeFixture['expected_envelope']
): StructuredEditProviderBatchExecutionReceiptReplaySessionEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    batchReceiptReplaySession: normalizeStructuredEditProviderBatchExecutionReceiptReplaySession(
      raw.batch_receipt_replay_session
    )
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflow(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflow {
  return {
    receiptReplaySession: normalizeStructuredEditProviderExecutionReceiptReplaySession(
      raw.receipt_replay_session
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowEnvelope(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    receiptReplayWorkflow: normalizeStructuredEditProviderExecutionReceiptReplayWorkflow(
      raw.receipt_replay_workflow
    )
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflow(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflow {
  return {
    workflows: raw.workflows.map((workflow: any) =>
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflow(workflow)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowEnvelope(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    batchReceiptReplayWorkflow: normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflow(
      raw.batch_receipt_replay_workflow
    )
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowResult(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowResult {
  return {
    receiptReplayWorkflow: normalizeStructuredEditProviderExecutionReceiptReplayWorkflow(
      raw.receipt_replay_workflow
    ),
    receiptReplayApplication: normalizeStructuredEditProviderExecutionReceiptReplayApplication(
      raw.receipt_replay_application
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowResultEnvelope(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowResultEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    receiptReplayWorkflowResult:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowResult(
        raw.receipt_replay_workflow_result
      )
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowResult(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowResult {
  return {
    receiptReplayWorkflowResults: raw.receipt_replay_workflow_results.map((result: any) =>
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowResult(result)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowReviewRequest(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowReviewRequest {
  return {
    receiptReplayWorkflowResult:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowResult(
        raw.receipt_replay_workflow_result
      ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyRequest(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowApplyRequest {
  return {
    receiptReplayWorkflowReviewRequest:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowReviewRequest(
        raw.receipt_replay_workflow_review_request
      ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplySession(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowApplySession {
  return {
    receiptReplayWorkflowApplyRequest:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyRequest(
        raw.receipt_replay_workflow_apply_request
      ),
    receiptReplaySession: normalizeStructuredEditProviderExecutionReceiptReplaySession(
      raw.receipt_replay_session
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyResult(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowApplyResult {
  return {
    receiptReplayWorkflowApplySession:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplySession(
        raw.receipt_replay_workflow_apply_session
      ),
    receiptReplayWorkflowResult:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowResult(
        raw.receipt_replay_workflow_result
      ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecision(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecision {
  return {
    receiptReplayWorkflowApplyResult:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyResult(
        raw.receiptReplayWorkflowApplyResult ?? raw.receipt_replay_workflow_apply_result
      ),
    decision: raw.decision,
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcome(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcome {
  return {
    receiptReplayWorkflowApplyDecision:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecision(
        raw.receiptReplayWorkflowApplyDecision ?? raw.receipt_replay_workflow_apply_decision
      ),
    outcome: raw.outcome,
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlement(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlement {
  return {
    receiptReplayWorkflowApplyDecisionOutcome:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcome(
        raw.receiptReplayWorkflowApplyDecisionOutcome ??
          raw.receipt_replay_workflow_apply_decision_outcome
      ),
    settlement: raw.settlement,
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmation(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmation {
  return {
    receiptReplayWorkflowApplyDecisionSettlement:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlement(
        raw.receiptReplayWorkflowApplyDecisionSettlement ??
          raw.receipt_replay_workflow_apply_decision_settlement
      ),
    confirmation: raw.confirmation,
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReport(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReport {
  return {
    receiptReplayWorkflowApplyDecisionConfirmation:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmation(
        raw.receiptReplayWorkflowApplyDecisionConfirmation ??
          raw.receipt_replay_workflow_apply_decision_confirmation
      ),
    closureReport: raw.closureReport ?? raw.closure_report,
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionAuditRecord(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionAuditRecord {
  return {
    receiptReplayWorkflowApplyDecisionClosureReport:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReport(
        raw.receiptReplayWorkflowApplyDecisionClosureReport ??
          raw.receipt_replay_workflow_apply_decision_closure_report
      ),
    auditRecord: raw.auditRecord ?? raw.audit_record,
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope {
  return {
    kind: raw.kind,
    version: raw.version,
    receiptReplayWorkflowApplyDecisionConfirmation:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmation(
        raw.receiptReplayWorkflowApplyDecisionConfirmation ??
          raw.receipt_replay_workflow_apply_decision_confirmation
      )
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope {
  return {
    kind: raw.kind,
    version: raw.version,
    receiptReplayWorkflowApplyDecisionClosureReport:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReport(
        raw.receiptReplayWorkflowApplyDecisionClosureReport ??
          raw.receipt_replay_workflow_apply_decision_closure_report
      )
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionEnvelope(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionEnvelope {
  return {
    kind: raw.kind,
    version: raw.version,
    receiptReplayWorkflowApplyDecision:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecision(
        raw.receiptReplayWorkflowApplyDecision ?? raw.receipt_replay_workflow_apply_decision
      )
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope {
  return {
    kind: raw.kind,
    version: raw.version,
    receiptReplayWorkflowApplyDecisionOutcome:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcome(
        raw.receiptReplayWorkflowApplyDecisionOutcome ??
          raw.receipt_replay_workflow_apply_decision_outcome
      )
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope {
  return {
    kind: raw.kind,
    version: raw.version,
    receiptReplayWorkflowApplyDecisionSettlement:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlement(
        raw.receiptReplayWorkflowApplyDecisionSettlement ??
          raw.receipt_replay_workflow_apply_decision_settlement
      )
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyResultEnvelope(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowApplyResultEnvelope {
  return {
    kind: raw.kind,
    version: raw.version,
    receiptReplayWorkflowApplyResult:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyResult(
        raw.receipt_replay_workflow_apply_result
      )
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplySessionEnvelope(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowApplySessionEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    receiptReplayWorkflowApplySession:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplySession(
        raw.receipt_replay_workflow_apply_session
      )
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyRequestEnvelope(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowApplyRequestEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    receiptReplayWorkflowApplyRequest:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyRequest(
        raw.receipt_replay_workflow_apply_request
      )
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyRequest(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyRequest {
  return {
    applyRequests: raw.apply_requests.map((request: any) =>
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyRequest(request)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplySession(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplySession {
  return {
    applySessions: raw.apply_sessions.map((session: any) =>
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplySession(session)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResult(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResult {
  return {
    applyResults: raw.apply_results.map((result: any) =>
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyResult(result)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecision(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecision {
  return {
    applyDecisions: (raw.applyDecisions ?? raw.apply_decisions ?? []).map((entry: any) =>
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecision(entry)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcome(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcome {
  return {
    applyDecisionOutcomes: (raw.applyDecisionOutcomes ?? raw.apply_decision_outcomes ?? []).map(
      (entry: any) =>
        normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcome(entry)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlement(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlement {
  return {
    applyDecisionSettlements: (
      raw.applyDecisionSettlements ??
      raw.apply_decision_settlements ??
      []
    ).map((entry: any) =>
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlement(entry)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmation(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmation {
  return {
    applyDecisionConfirmations: (
      raw.applyDecisionConfirmations ??
      raw.apply_decision_confirmations ??
      []
    ).map((entry: any) =>
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmation(entry)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReport(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReport {
  return {
    closureReports: (raw.closureReports ?? raw.closure_reports ?? []).map((entry: any) =>
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReport(entry)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplySessionEnvelope(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplySessionEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    batchReceiptReplayWorkflowApplySession:
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplySession(
        raw.batch_receipt_replay_workflow_apply_session
      )
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResultEnvelope(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResultEnvelope {
  return {
    kind: raw.kind,
    version: raw.version,
    batchReceiptReplayWorkflowApplyResult:
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResult(
        raw.batch_receipt_replay_workflow_apply_result
      )
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionEnvelope(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionEnvelope {
  return {
    kind: raw.kind,
    version: raw.version,
    batchReceiptReplayWorkflowApplyDecision:
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecision(
        raw.batchReceiptReplayWorkflowApplyDecision ??
          raw.batch_receipt_replay_workflow_apply_decision
      )
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope {
  return {
    kind: raw.kind,
    version: raw.version,
    batchReceiptReplayWorkflowApplyDecisionOutcome:
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcome(
        raw.batchReceiptReplayWorkflowApplyDecisionOutcome ??
          raw.batch_receipt_replay_workflow_apply_decision_outcome
      )
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope {
  return {
    kind: raw.kind,
    version: raw.version,
    batchReceiptReplayWorkflowApplyDecisionSettlement:
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlement(
        raw.batchReceiptReplayWorkflowApplyDecisionSettlement ??
          raw.batch_receipt_replay_workflow_apply_decision_settlement
      )
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope {
  return {
    kind: raw.kind,
    version: raw.version,
    batchReceiptReplayWorkflowApplyDecisionConfirmation:
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmation(
        raw.batchReceiptReplayWorkflowApplyDecisionConfirmation ??
          raw.batch_receipt_replay_workflow_apply_decision_confirmation
      )
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope {
  return {
    kind: raw.kind,
    version: raw.version,
    batchReceiptReplayWorkflowApplyDecisionClosureReport:
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReport(
        raw.batchReceiptReplayWorkflowApplyDecisionClosureReport ??
          raw.batch_receipt_replay_workflow_apply_decision_closure_report
      )
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyRequestEnvelope(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyRequestEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    batchReceiptReplayWorkflowApplyRequest:
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyRequest(
        raw.batch_receipt_replay_workflow_apply_request
      )
  };
}

function normalizeStructuredEditProviderExecutionReceiptReplayWorkflowReviewRequestEnvelope(
  raw: any
): StructuredEditProviderExecutionReceiptReplayWorkflowReviewRequestEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    receiptReplayWorkflowReviewRequest:
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowReviewRequest(
        raw.receipt_replay_workflow_review_request
      )
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowReviewRequest(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowReviewRequest {
  return {
    reviewRequests: raw.review_requests.map((request: any) =>
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowReviewRequest(request)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowReviewRequestEnvelope(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowReviewRequestEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    batchReceiptReplayWorkflowReviewRequest:
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowReviewRequest(
        raw.batch_receipt_replay_workflow_review_request
      )
  };
}

function normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowResultEnvelope(
  raw: any
): StructuredEditProviderBatchExecutionReceiptReplayWorkflowResultEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    batchReceiptReplayWorkflowResult:
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowResult(
        raw.batch_receipt_replay_workflow_result
      )
  };
}

function normalizeStructuredEditProviderBatchExecutionHandoff(
  raw: StructuredEditProviderBatchExecutionHandoffFixture['cases'][number]['batch_execution_handoff']
): StructuredEditProviderBatchExecutionHandoff {
  return {
    handoffs: raw.handoffs.map((handoff) =>
      normalizeStructuredEditProviderExecutionHandoff(handoff)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionHandoffEnvelope(
  raw: StructuredEditProviderBatchExecutionHandoffEnvelopeFixture['expected_envelope']
): StructuredEditProviderBatchExecutionHandoffEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    batchExecutionHandoff: normalizeStructuredEditProviderBatchExecutionHandoff(
      raw.batch_execution_handoff
    )
  };
}

function normalizeStructuredEditProviderExecutionPlanEnvelope(
  raw: StructuredEditProviderExecutionPlanEnvelopeFixture['expected_envelope']
): StructuredEditProviderExecutionPlanEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    executionPlan: normalizeStructuredEditProviderExecutionPlan(raw.execution_plan)
  };
}

function normalizeStructuredEditProviderBatchExecutionPlan(
  raw: StructuredEditProviderBatchExecutionPlanFixture['cases'][number]['batch_execution_plan']
): StructuredEditProviderBatchExecutionPlan {
  return {
    plans: raw.plans.map((plan) => normalizeStructuredEditProviderExecutionPlan(plan)),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionPlanEnvelope(
  raw: StructuredEditProviderBatchExecutionPlanEnvelopeFixture['expected_envelope']
): StructuredEditProviderBatchExecutionPlanEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    batchExecutionPlan: normalizeStructuredEditProviderBatchExecutionPlan(raw.batch_execution_plan)
  };
}

function normalizeStructuredEditProviderExecutionApplicationEnvelope(
  raw: StructuredEditProviderExecutionApplicationEnvelopeFixture['expected_envelope']
): StructuredEditProviderExecutionApplicationEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    providerExecutionApplication: normalizeStructuredEditProviderExecutionApplication(
      raw.provider_execution_application
    )
  };
}

function normalizeStructuredEditProviderExecutionRequestEnvelope(
  raw: StructuredEditProviderExecutionRequestEnvelopeFixture['expected_envelope']
): StructuredEditProviderExecutionRequestEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    executionRequest: normalizeStructuredEditProviderExecutionRequest(raw.execution_request)
  };
}

function normalizeStructuredEditExecutionReportEnvelope(
  raw: StructuredEditExecutionReportEnvelopeFixture['expected_envelope']
): StructuredEditExecutionReportEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    report: normalizeStructuredEditExecutionReport(raw.report)
  };
}

function normalizeStructuredEditBatchRequest(
  raw: StructuredEditBatchRequestFixture['cases'][number]['batch_request']
): StructuredEditBatchRequest {
  return {
    requests: raw.requests.map((request) => normalizeStructuredEditRequest(request)),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionRequest(
  raw: StructuredEditProviderBatchExecutionRequestFixture['cases'][number]['batch_execution_request']
): StructuredEditProviderBatchExecutionRequest {
  return {
    requests: raw.requests.map((request) =>
      normalizeStructuredEditProviderExecutionRequest(request)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionDispatch(
  raw: StructuredEditProviderBatchExecutionDispatchFixture['cases'][number]['batch_dispatch']
): StructuredEditProviderBatchExecutionDispatch {
  return {
    dispatches: raw.dispatches.map((dispatch) =>
      normalizeStructuredEditProviderExecutionDispatch(dispatch)
    ),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionDispatchEnvelope(
  raw: StructuredEditProviderBatchExecutionDispatchEnvelopeFixture['expected_envelope']
): StructuredEditProviderBatchExecutionDispatchEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    batchDispatch: normalizeStructuredEditProviderBatchExecutionDispatch(raw.batch_dispatch)
  };
}

function normalizeStructuredEditProviderBatchExecutionReport(
  raw: StructuredEditProviderBatchExecutionReportFixture['cases'][number]['batch_report']
): StructuredEditProviderBatchExecutionReport {
  return {
    applications: raw.applications.map((application) =>
      normalizeStructuredEditProviderExecutionApplication(application)
    ),
    diagnostics: raw.diagnostics.map((diagnostic) => normalizeDiagnostic(diagnostic)),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditProviderBatchExecutionReportEnvelope(
  raw: StructuredEditProviderBatchExecutionReportEnvelopeFixture['expected_envelope']
): StructuredEditProviderBatchExecutionReportEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    batchReport: normalizeStructuredEditProviderBatchExecutionReport(raw.batch_report)
  };
}

function normalizeStructuredEditProviderBatchExecutionRequestEnvelope(
  raw: StructuredEditProviderBatchExecutionRequestEnvelopeFixture['expected_envelope']
): StructuredEditProviderBatchExecutionRequestEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    batchExecutionRequest: normalizeStructuredEditProviderBatchExecutionRequest(
      raw.batch_execution_request
    )
  };
}

function normalizeStructuredEditBatchReport(
  raw: StructuredEditBatchReportFixture['cases'][number]['batch_report']
): StructuredEditBatchReport {
  return {
    reports: raw.reports.map((report) => normalizeStructuredEditExecutionReport(report)),
    diagnostics: raw.diagnostics.map((diagnostic) => normalizeDiagnostic(diagnostic)),
    metadata: raw.metadata
  };
}

function normalizeStructuredEditBatchReportEnvelope(
  raw: StructuredEditBatchReportEnvelopeFixture['expected_envelope']
): StructuredEditBatchReportEnvelope {
  return {
    kind: raw.kind,
    version: STRUCTURED_EDIT_TRANSPORT_VERSION,
    batchReport: normalizeStructuredEditBatchReport(raw.batch_report)
  };
}

function normalizeProjectedChildReviewCase(
  raw: ProjectedChildReviewCasesFixture['cases'][number]
): ProjectedChildReviewCase {
  return {
    caseId: raw.case_id,
    parentOperationId: raw.parent_operation_id,
    childOperationId: raw.child_operation_id,
    surfacePath: raw.surface_path,
    delegatedCaseId: raw.delegated_case_id,
    delegatedApplyGroup: raw.delegated_apply_group,
    delegatedRuntimeSurfacePath: raw.delegated_runtime_surface_path
  };
}

function normalizeProjectedChildReviewGroup(
  raw: ProjectedChildReviewGroupsFixture['expected_groups'][number]
): ProjectedChildReviewGroup {
  return {
    delegatedApplyGroup: raw.delegated_apply_group,
    parentOperationId: raw.parent_operation_id,
    childOperationId: raw.child_operation_id,
    delegatedRuntimeSurfacePath: raw.delegated_runtime_surface_path,
    caseIds: raw.case_ids,
    delegatedCaseIds: raw.delegated_case_ids
  };
}

function normalizeProjectedChildReviewGroupProgress(
  raw: ProjectedChildReviewGroupProgressFixture['expected_progress'][number]
): ProjectedChildReviewGroupProgress {
  return {
    delegatedApplyGroup: raw.delegated_apply_group,
    parentOperationId: raw.parent_operation_id,
    childOperationId: raw.child_operation_id,
    delegatedRuntimeSurfacePath: raw.delegated_runtime_surface_path,
    resolvedCaseIds: raw.resolved_case_ids,
    pendingCaseIds: raw.pending_case_ids,
    complete: raw.complete
  };
}

describe('ast-merge shared fixtures', () => {
  it('conforms to the slice-790 generic merge IR fixture', () => {
    const fixture = readFixture<{
      merge_ir: MergeIR;
      expected: {
        version: string;
        node_class_count: number;
        change_kinds: readonly string[];
        ordered_node_count: number;
      };
    }>('diagnostics', 'slice-790-generic-merge-ir', 'generic-merge-ir.json');
    const mergeIR = fixture.merge_ir;

    expect(mergeIR.version).toBe(fixture.expected.version);
    expect(mergeIR.node_classes).toHaveLength(fixture.expected.node_class_count);
    expect(mergeIR.ordered_nodes).toHaveLength(fixture.expected.ordered_node_count);
    expect(mergeIR.changes.map((change) => change.kind)).toEqual(fixture.expected.change_kinds);
    expect(mergeIR.node_classes[0]?.node_ids.left).toBe('left-import-fmt');
    expect(mergeIR.changes[1]?.class_id).toBe('class-import-strings');
  });

  it('conforms to the slice-955 comment trivia attachment contract fixture', () => {
    const fixture = readFixture<{
      owner_nodes: readonly CommentOwnerNode[];
      comment_styles: readonly CommentStyleDefinition[];
      comment_regions: readonly (CommentRegion & {
        expected: {
          start_line: number;
          end_line: number;
          text: string;
          normalized_content: string;
          signature: readonly string[];
          freeze_actions: readonly string[];
        };
      })[];
      layout_gaps: readonly (LayoutGap & {
        expected: {
          line_count: number;
          blank_line_count: number;
          controller_owner_id: string | null;
          fallback_owner_id: string | null;
          effective_controller_with_after_removed?: string;
        };
      })[];
      attachments: readonly (CommentAttachment & {
        expected: {
          region_count: number;
          layout_gap_count: number;
          empty: boolean;
          leading_region_layout_owned: boolean;
          trailing_region_layout_owned: boolean;
          freeze_marker: boolean;
        };
      })[];
      contract_rules: readonly string[];
      expected: {
        owner_count: number;
        comment_region_count: number;
        layout_gap_count: number;
        attachment_count: number;
      };
    }>(
      'diagnostics',
      'slice-955-comment-trivia-attachment-contract',
      'comment-trivia-attachment-contract.json'
    );

    const regions = new Map(fixture.comment_regions.map((region) => [region.id, region]));
    const gaps = new Map(fixture.layout_gaps.map((gap) => [gap.id, gap]));

    expect(fixture.owner_nodes).toHaveLength(fixture.expected.owner_count);
    expect(fixture.comment_regions).toHaveLength(fixture.expected.comment_region_count);
    expect(fixture.layout_gaps).toHaveLength(fixture.expected.layout_gap_count);
    expect(fixture.attachments).toHaveLength(fixture.expected.attachment_count);
    expect(fixture.comment_styles[0]?.style).toBe('hash_comment');
    expect(fixture.comment_styles[0]?.line_prefix).toBe('#');

    for (const region of fixture.comment_regions) {
      expect(commentRegionStartLine(region)).toBe(region.expected.start_line);
      expect(commentRegionEndLine(region)).toBe(region.expected.end_line);
      expect(commentRegionText(region)).toBe(region.expected.text);
      expect(commentRegionNormalizedContent(region)).toBe(region.expected.normalized_content);
      expect(commentRegionSignature(region)).toEqual(region.expected.signature);
      expect(commentRegionFreezeActions(region, 'smorg')).toEqual(region.expected.freeze_actions);
    }

    for (const gap of fixture.layout_gaps) {
      expect(layoutGapLineCount(gap)).toBe(gap.expected.line_count);
      expect(layoutGapBlankLineCount(gap)).toBe(gap.expected.blank_line_count);
      expect(layoutGapControllerOwnerId(gap) ?? null).toBe(gap.expected.controller_owner_id);
      expect(layoutGapFallbackOwnerId(gap) ?? null).toBe(gap.expected.fallback_owner_id);
      if (gap.expected.effective_controller_with_after_removed !== undefined) {
        expect(layoutGapEffectiveControllerOwnerId(gap, new Set([gap.after_owner_id!]))).toBe(
          gap.expected.effective_controller_with_after_removed
        );
      }
    }

    for (const attachment of fixture.attachments) {
      expect(commentAttachmentRegionCount(attachment, regions)).toBe(
        attachment.expected.region_count
      );
      expect(commentAttachmentLayoutGapCount(attachment, gaps)).toBe(
        attachment.expected.layout_gap_count
      );
      expect(commentAttachmentEmpty(attachment, regions)).toBe(attachment.expected.empty);
      expect(commentAttachmentLeadingRegionLayoutOwned(attachment, regions, gaps)).toBe(
        attachment.expected.leading_region_layout_owned
      );
      expect(commentAttachmentTrailingRegionLayoutOwned(attachment, regions, gaps)).toBe(
        attachment.expected.trailing_region_layout_owned
      );
      expect(commentAttachmentFreezeMarker(attachment, regions, 'smorg')).toBe(
        attachment.expected.freeze_marker
      );
    }

    expect(fixture.contract_rules.some((rule) => rule.includes('passive data'))).toBe(true);
  });

  it('conforms to the slice-956 merge result decision contract fixture', () => {
    const fixture = readFixture<{
      decisions: readonly MergeDecisionRecord[];
      expected: {
        decision_count: number;
        ordered_decision_ids: readonly string[];
        decision_summary: Readonly<Record<string, number>>;
        source_summary: Readonly<Record<string, number>>;
        unresolved_count: number;
        review_required: boolean;
        line_count: number;
      };
    }>(
      'diagnostics',
      'slice-956-merge-result-decision-contract',
      'merge-result-decision-contract.json'
    );
    const orderedIds = fixture.decisions.map((decision) => decision.id);
    const unresolvedCount = fixture.decisions.filter(
      (decision) => decision.decision === 'unresolved'
    ).length;

    expect(fixture.decisions).toHaveLength(fixture.expected.decision_count);
    expect(orderedIds).toEqual(fixture.expected.ordered_decision_ids);
    expect(mergeDecisionSummary(fixture.decisions)).toEqual(fixture.expected.decision_summary);
    expect(mergeDecisionSourceSummary(fixture.decisions)).toEqual(fixture.expected.source_summary);
    expect(unresolvedCount).toBe(fixture.expected.unresolved_count);
    expect(mergeDecisionReviewRequired(fixture.decisions)).toBe(fixture.expected.review_required);
    expect(fixture.decisions).toHaveLength(fixture.expected.line_count);
  });

  it('conforms to the slice-957 freeze directive execution contract fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        id: string;
        style: string;
        token: string;
        lines: readonly string[];
        expected: {
          valid: boolean;
          block_count: number;
          diagnostic_count: number;
          blocks: readonly FreezeDirectiveBlock[];
          diagnostics?: readonly FreezeDirectiveDiagnostic[];
          line_queries: readonly {
            line: number;
            in_freeze: boolean;
            block_id: string | null;
          }[];
        };
      }[];
      expected: {
        case_count: number;
        valid_case_count: number;
        invalid_case_count: number;
      };
    }>(
      'diagnostics',
      'slice-957-freeze-directive-execution-contract',
      'freeze-directive-execution-contract.json'
    );
    let validCount = 0;
    let invalidCount = 0;

    for (const testCase of fixture.cases) {
      const { blocks, diagnostics } = detectFreezeDirectiveBlocks(
        testCase.id,
        testCase.lines,
        testCase.token,
        testCase.style
      );
      if (testCase.expected.valid) validCount += 1;
      else invalidCount += 1;

      expect(blocks).toHaveLength(testCase.expected.block_count);
      expect(diagnostics).toHaveLength(testCase.expected.diagnostic_count);
      expect(diagnostics.length === 0).toBe(testCase.expected.valid);
      if (blocks.length > 0) expect(blocks).toEqual(testCase.expected.blocks);
      if (diagnostics.length > 0) {
        expect(
          diagnostics.map((diagnostic) => ({
            category: diagnostic.category,
            severity: diagnostic.severity,
            line: diagnostic.line
          }))
        ).toEqual(testCase.expected.diagnostics);
      }
      for (const query of testCase.expected.line_queries) {
        const block = freezeDirectiveBlockForLine(blocks, query.line);
        expect(block !== undefined).toBe(query.in_freeze);
        if (block !== undefined) expect(block.id).toBe(query.block_id);
      }
    }

    expect(fixture.cases).toHaveLength(fixture.expected.case_count);
    expect(validCount).toBe(fixture.expected.valid_case_count);
    expect(invalidCount).toBe(fixture.expected.invalid_case_count);
  });

  it('conforms to the slice-906 merge engine suite setting fixture', () => {
    const fixture = readFixture<{
      settings: {
        default_engine: MergeEngine;
        experimental_engine: MergeEngine;
        supported_engines: readonly MergeEngine[];
        environment_variable: string;
        experimental_policy: string;
        runs_same_suite: boolean;
      };
      expected: {
        default_engine: MergeEngine;
        experimental_engine: MergeEngine;
        supported_engine_count: number;
        environment_variable: string;
        experimental_policy: string;
        runs_same_suite: boolean;
      };
    }>('diagnostics', 'slice-906-merge-engine-suite-setting', 'merge-engine-suite-setting.json');

    expect(normalizeMergeEngine()).toBe(fixture.expected.default_engine);
    expect(normalizeMergeEngine(fixture.settings.experimental_engine)).toBe(
      fixture.expected.experimental_engine
    );
    expect(fixture.settings.supported_engines).toHaveLength(
      fixture.expected.supported_engine_count
    );
    expect(mergeEngineEnvironmentVariable).toBe(fixture.expected.environment_variable);
    expect(fixture.settings.experimental_policy).toBe(fixture.expected.experimental_policy);
    expect(fixture.settings.runs_same_suite).toBe(fixture.expected.runs_same_suite);
    expect(
      mergeEngineFromEnvironment({
        [mergeEngineEnvironmentVariable]: fixture.settings.experimental_engine
      })
    ).toBe('merge_ir_experimental');

    const plan = planNamedConformanceSuitesWithDiagnostics(
      {
        family_feature_profiles: [],
        suite_descriptors: [
          {
            kind: 'family',
            subject: { grammar: 'go' },
            roles: ['case']
          }
        ],
        families: {
          go: [
            {
              role: 'case',
              path: ['go', 'case.json']
            }
          ]
        }
      },
      {
        familyProfiles: {
          go: {
            family: 'go',
            supportedDialects: [],
            supportedPolicies: []
          }
        },
        mergeEngine: 'merge_ir_experimental'
      }
    );

    expect(plan.entries).toHaveLength(1);
    expect(plan.entries[0]?.plan.mergeEngine).toBe('merge_ir_experimental');
    expect(plan.entries[0]?.plan.entries[0]?.run.mergeEngine).toBe('merge_ir_experimental');
  });

  it('conforms to the slice-791 pairwise matchings fixture', () => {
    const fixture = readFixture<{
      pairwise_matchings: readonly PairwiseMatching[];
      expected: {
        matching_ids: readonly string[];
        total_match_count: number;
        unmatched_insertions: readonly string[];
        unmatched_deletions: readonly string[];
      };
    }>('diagnostics', 'slice-791-pairwise-matchings', 'pairwise-matchings.json');
    const matchings = fixture.pairwise_matchings;

    expect(matchings.map((matching) => matching.matching_id)).toEqual(
      fixture.expected.matching_ids
    );
    expect(matchings.reduce((sum, matching) => sum + matching.matches.length, 0)).toBe(
      fixture.expected.total_match_count
    );
    expect(matchings[0]?.unmatched_to[0]).toBe('left-import-os');
    expect(matchings[1]?.unmatched_from[0]).toBe('base-decl-greet');
    expect(matchings[2]?.matches[1]?.diagnostics[0]).toBe('sibling position changed');
  });

  it('conforms to the slice-792 class mapping fixture', () => {
    const fixture = readFixture<{
      class_mapping: ClassMappingReport;
      expected: {
        class_count: number;
        diagnostic_categories: readonly string[];
        conflicted_class_ids: readonly string[];
      };
    }>('diagnostics', 'slice-792-class-mapping', 'class-mapping.json');
    const report = fixture.class_mapping;

    expect(report.node_classes).toHaveLength(fixture.expected.class_count);
    expect(report.diagnostics.map((diagnostic) => diagnostic.category)).toEqual(
      fixture.expected.diagnostic_categories
    );
    expect(report.diagnostics.map((diagnostic) => diagnostic.class_id)).toEqual(
      fixture.expected.conflicted_class_ids
    );
    expect(report.node_classes[2]?.node_ids.right).toBeUndefined();
    expect(report.diagnostics[1]?.category).toBe('delete_edit_disagreement');
  });

  it('conforms to the slice-793 PCS change-set generation fixture', () => {
    const fixture = readFixture<{
      pcs: PCS;
      change_sets: readonly ChangeSet[];
      expected: {
        pcs_constraint_count: number;
        change_set_count: number;
        change_kinds: readonly string[];
        diagnostic_count: number;
      };
    }>('diagnostics', 'slice-793-pcs-change-set-generation', 'pcs-change-set-generation.json');
    const changeKinds = fixture.change_sets.flatMap((changeSet) =>
      changeSet.changes.map((change) => change.kind)
    );
    const diagnosticCount = fixture.change_sets.reduce(
      (sum, changeSet) => sum + changeSet.diagnostics.length,
      0
    );

    expect(fixture.pcs.constraints).toHaveLength(fixture.expected.pcs_constraint_count);
    expect(fixture.change_sets).toHaveLength(fixture.expected.change_set_count);
    expect(changeKinds).toEqual(fixture.expected.change_kinds);
    expect(diagnosticCount).toBe(fixture.expected.diagnostic_count);
    expect(fixture.pcs.constraints[2]?.predecessor_class_id).toBe('class-import-strings');
    expect(fixture.change_sets[1]?.changes[1]?.kind).toBe('delete');
  });

  it('conforms to the slice-794 raw merge change-set union fixture', () => {
    const fixture = readFixture<{
      raw_merge: RawMerge;
      expected: {
        raw_change_count: number;
        input_change_set_count: number;
        sides: readonly string[];
        conflicting_class_candidates: readonly string[];
      };
    }>('diagnostics', 'slice-794-raw-merge-change-set-union', 'raw-merge-change-set-union.json');
    const sides = fixture.raw_merge.changes.reduce<string[]>((memo, change) => {
      if (!memo.includes(change.side)) memo.push(change.side);
      return memo;
    }, []);
    const classDeclGreetCount = fixture.raw_merge.changes.filter(
      (change) => change.class_id === 'class-decl-greet'
    ).length;

    expect(fixture.raw_merge.changes).toHaveLength(fixture.expected.raw_change_count);
    expect(fixture.raw_merge.input_change_set_ids).toHaveLength(
      fixture.expected.input_change_set_count
    );
    expect(sides).toEqual(fixture.expected.sides);
    expect(classDeclGreetCount).toBe(2);
    expect(fixture.raw_merge.diagnostics[0]).toBe(
      'raw merge intentionally preserves both sides before inconsistency detection'
    );
  });

  it('conforms to the slice-795 inconsistency detection fixture', () => {
    const fixture = readFixture<{
      inconsistency_report: InconsistencyReport;
      expected: {
        inconsistency_count: number;
        categories: readonly string[];
        blocking_count: number;
      };
    }>('diagnostics', 'slice-795-inconsistency-detection', 'inconsistency-detection.json');
    const report = fixture.inconsistency_report;

    expect(report.inconsistencies).toHaveLength(fixture.expected.inconsistency_count);
    expect(report.inconsistencies.map((item) => item.category)).toEqual(
      fixture.expected.categories
    );
    expect(report.inconsistencies.filter((item) => item.severity === 'error')).toHaveLength(
      fixture.expected.blocking_count
    );
    expect(report.inconsistencies[1]?.change_ids[1]).toBe('right-delete-greet');
  });

  it('conforms to the slice-907 merge IR experimental evaluation fixture', () => {
    const fixture = readFixture<{
      request: {
        merge_engine: MergeEngine;
        raw_merge_id: string;
        report_id: string;
        change_sets: readonly ChangeSet[];
      };
      expected: {
        merge_engine: MergeEngine;
        raw_change_count: number;
        input_change_set_count: number;
        categories: readonly string[];
        blocking_count: number;
        outcome: string;
      };
    }>(
      'diagnostics',
      'slice-907-merge-ir-experimental-evaluation',
      'merge-ir-experimental-evaluation.json'
    );
    const report = evaluateMergeIRChangeSets(
      fixture.request.merge_engine,
      fixture.request.raw_merge_id,
      fixture.request.report_id,
      fixture.request.change_sets
    );
    const categories = report.inconsistency_report.inconsistencies.map(
      (inconsistency) => inconsistency.category
    );
    const blockingCount = report.inconsistency_report.inconsistencies.filter(
      (inconsistency) => inconsistency.severity === 'error'
    ).length;

    expect(report.merge_engine).toBe(fixture.expected.merge_engine);
    expect(report.raw_merge.changes).toHaveLength(fixture.expected.raw_change_count);
    expect(report.raw_merge.input_change_set_ids).toHaveLength(
      fixture.expected.input_change_set_count
    );
    expect(categories).toEqual(fixture.expected.categories);
    expect(blockingCount).toBe(fixture.expected.blocking_count);
    expect(report.outcome).toBe(fixture.expected.outcome);
  });

  it('conforms to the slice-796 merge IR comparison fixture', () => {
    const fixture = readFixture<{
      comparison: MergeIRComparisonReport;
      expected: {
        case_count: number;
        families: readonly string[];
        merge_ir_wins: number;
        recommendation: string;
      };
    }>('diagnostics', 'slice-796-merge-ir-comparison', 'merge-ir-comparison.json');
    const report = fixture.comparison;

    expect(report.cases).toHaveLength(fixture.expected.case_count);
    expect(report.cases.map((testCase) => testCase.family)).toEqual(fixture.expected.families);
    expect(report.summary.merge_ir_wins).toBe(fixture.expected.merge_ir_wins);
    expect(report.summary.recommendation).toBe(fixture.expected.recommendation);
    expect(report.cases[4]?.merge_ir_advantage).toBe('defer');
  });

  it('conforms to the slice-797 structural matching baseline fixture', () => {
    const fixture = readFixture<{
      matching: StructuralMatchingReport;
      expected: {
        strategy: string;
        match_count: number;
        unmatched_from_count: number;
        unmatched_to_count: number;
        move_detection: boolean;
      };
    }>(
      'diagnostics',
      'slice-797-structural-matching-baseline',
      'structural-matching-baseline.json'
    );
    const report = fixture.matching;

    expect(report.strategy).toBe(fixture.expected.strategy);
    expect(report.matches).toHaveLength(fixture.expected.match_count);
    expect(report.unmatched_from).toHaveLength(fixture.expected.unmatched_from_count);
    expect(report.unmatched_to).toHaveLength(fixture.expected.unmatched_to_count);
    expect(fixture.expected.move_detection).toBe(false);
    expect(report.matches[1]?.from_path).toBe('/declarations/Greet');
  });

  it('conforms to the slice-798 signature matching commutative parent fixture', () => {
    const fixture = readFixture<{
      parent: SignatureMatchingParent;
      matching: SignatureMatchingReport;
      expected: {
        strategy: string;
        parent_policy: string;
        signature_components: readonly string[];
        match_count: number;
        unmatched_from_count: number;
        unmatched_to_count: number;
        order_sensitive: boolean;
        first_match_signature: string;
        first_match_to_path: string;
      };
    }>(
      'diagnostics',
      'slice-798-signature-matching-commutative-parent',
      'signature-matching-commutative-parent.json'
    );
    const report = fixture.matching;

    expect(fixture.parent.child_order).toBe(fixture.expected.parent_policy);
    expect(report.strategy).toBe(fixture.expected.strategy);
    expect(report.parent_policy).toBe(fixture.expected.parent_policy);
    expect(report.signature_components).toEqual(fixture.expected.signature_components);
    expect(report.matches).toHaveLength(fixture.expected.match_count);
    expect(report.unmatched_from).toHaveLength(fixture.expected.unmatched_from_count);
    expect(report.unmatched_to).toHaveLength(fixture.expected.unmatched_to_count);
    expect(fixture.expected.order_sensitive).toBe(false);
    expect(report.matches[0]?.signature).toBe(fixture.expected.first_match_signature);
    expect(report.matches[0]?.to_path).toBe(fixture.expected.first_match_to_path);
  });

  it('conforms to the slice-799 source-text normalized leaf matching fixture', () => {
    const fixture = readFixture<{
      matching: SourceTextNormalizedMatchingReport;
      expected: {
        strategy: string;
        normalization: readonly string[];
        leaf_kinds: readonly string[];
        match_count: number;
        unmatched_from_count: number;
        unmatched_to_count: number;
        first_match_normalized_text: string;
        minimum_confidence: number;
      };
    }>(
      'diagnostics',
      'slice-799-source-text-normalized-leaf-matching',
      'source-text-normalized-leaf-matching.json'
    );
    const report = fixture.matching;

    expect(report.strategy).toBe(fixture.expected.strategy);
    expect(report.normalization).toEqual(fixture.expected.normalization);
    expect(report.leaf_kinds).toEqual(fixture.expected.leaf_kinds);
    expect(report.matches).toHaveLength(fixture.expected.match_count);
    expect(report.unmatched_from).toHaveLength(fixture.expected.unmatched_from_count);
    expect(report.unmatched_to).toHaveLength(fixture.expected.unmatched_to_count);
    expect(report.matches[0]?.normalized_text).toBe(fixture.expected.first_match_normalized_text);
    expect(report.matches[0]?.confidence).toBeGreaterThanOrEqual(
      fixture.expected.minimum_confidence
    );
  });

  it('conforms to the slice-800 move detection opt-in fixture', () => {
    const fixture = readFixture<{
      matching: MoveDetectionMatchingReport;
      expected: {
        strategy: string;
        capability: string;
        enabled: boolean;
        default_enabled: boolean;
        requires_stable_node_identity: boolean;
        match_count: number;
        move_count: number;
        first_moved_signature: string;
        first_moved_from_index: number;
        first_moved_to_index: number;
      };
    }>('diagnostics', 'slice-800-move-detection-opt-in', 'move-detection-opt-in.json');
    const report = fixture.matching;
    const moveCount = report.matches.filter((match) => match.moved).length;

    expect(report.strategy).toBe(fixture.expected.strategy);
    expect(report.capability.name).toBe(fixture.expected.capability);
    expect(report.capability.enabled).toBe(fixture.expected.enabled);
    expect(report.capability.default_enabled).toBe(fixture.expected.default_enabled);
    expect(report.capability.requires_stable_node_identity).toBe(
      fixture.expected.requires_stable_node_identity
    );
    expect(report.matches).toHaveLength(fixture.expected.match_count);
    expect(moveCount).toBe(fixture.expected.move_count);
    expect(report.matches[0]?.signature).toBe(fixture.expected.first_moved_signature);
    expect(report.matches[0]?.from_index).toBe(fixture.expected.first_moved_from_index);
    expect(report.matches[0]?.to_index).toBe(fixture.expected.first_moved_to_index);
  });

  it('conforms to the slice-801 rename-aware matching gated fixture', () => {
    const fixture = readFixture<{
      matching: RenameAwareMatchingReport;
      expected: {
        strategy: string;
        capability: string;
        status: string;
        enabled: boolean;
        requires_explicit_profile: boolean;
        requires_diagnostics: boolean;
        candidate_count: number;
        match_count: number;
        first_candidate_selected: boolean;
        first_candidate_body_hash: string;
      };
    }>('diagnostics', 'slice-801-rename-aware-matching-gated', 'rename-aware-matching-gated.json');
    const report = fixture.matching;

    expect(report.strategy).toBe(fixture.expected.strategy);
    expect(report.capability.name).toBe(fixture.expected.capability);
    expect(report.capability.status).toBe(fixture.expected.status);
    expect(report.capability.enabled).toBe(fixture.expected.enabled);
    expect(report.capability.requires_explicit_profile).toBe(
      fixture.expected.requires_explicit_profile
    );
    expect(report.capability.requires_diagnostics).toBe(fixture.expected.requires_diagnostics);
    expect(report.candidates).toHaveLength(fixture.expected.candidate_count);
    expect(report.matches).toHaveLength(fixture.expected.match_count);
    expect(report.candidates[0]?.selected).toBe(fixture.expected.first_candidate_selected);
    expect(report.candidates[0]?.stable_body_hash).toBe(fixture.expected.first_candidate_body_hash);
  });

  it('conforms to the slice-802 ambiguity diagnostics fixture', () => {
    const fixture = readFixture<{
      matching: AmbiguityMatchingReport;
      expected: {
        strategy: string;
        scope_path: string;
        ambiguous: boolean;
        match_count: number;
        ambiguity_count: number;
        diagnostic_category: string;
        first_ambiguity_signature: string;
        first_ambiguity_reason: string;
        first_ambiguity_selected: boolean;
      };
    }>('diagnostics', 'slice-802-ambiguity-diagnostics', 'ambiguity-diagnostics.json');
    const report = fixture.matching;

    expect(report.strategy).toBe(fixture.expected.strategy);
    expect(report.scope_path).toBe(fixture.expected.scope_path);
    expect(report.ambiguous).toBe(fixture.expected.ambiguous);
    expect(report.matches).toHaveLength(fixture.expected.match_count);
    expect(report.ambiguities).toHaveLength(fixture.expected.ambiguity_count);
    expect(report.diagnostics[0]?.category).toBe(fixture.expected.diagnostic_category);
    expect(report.ambiguities[0]?.signature).toBe(fixture.expected.first_ambiguity_signature);
    expect(report.ambiguities[0]?.reason).toBe(fixture.expected.first_ambiguity_reason);
    expect(report.ambiguities[0]?.selected).toBe(fixture.expected.first_ambiguity_selected);
  });

  it('conforms to the slice-803 duplicate signature tie-break fixture', () => {
    const fixture = readFixture<{
      matching: TieBreakMatchingReport;
      expected: {
        strategy: string;
        scope_path: string;
        tie_break_rules: readonly string[];
        match_count: number;
        first_match_signature: string;
        first_match_selected_by: string;
        rejected_candidate_count: number;
        first_rejected_by: string;
      };
    }>(
      'diagnostics',
      'slice-803-duplicate-signature-tie-break',
      'duplicate-signature-tie-break.json'
    );
    const report = fixture.matching;

    expect(report.strategy).toBe(fixture.expected.strategy);
    expect(report.scope_path).toBe(fixture.expected.scope_path);
    expect(report.tie_break_rules).toEqual(fixture.expected.tie_break_rules);
    expect(report.matches).toHaveLength(fixture.expected.match_count);
    expect(report.matches[0]?.signature).toBe(fixture.expected.first_match_signature);
    expect(report.matches[0]?.selected_by).toBe(fixture.expected.first_match_selected_by);
    expect(report.matches[0]?.rejected_candidates).toHaveLength(
      fixture.expected.rejected_candidate_count
    );
    expect(report.matches[0]?.rejected_candidates[0]?.rejected_by).toBe(
      fixture.expected.first_rejected_by
    );
  });

  it('conforms to the slice-804 matching debug artifacts fixture', () => {
    const fixture = readFixture<{
      debug_artifacts: MatchingDebugArtifacts;
      expected: {
        enabled: boolean;
        owner_set_count: number;
        candidate_count: number;
        selected_count: number;
        rejected_count: number;
        first_rejection_reason: string;
      };
    }>('diagnostics', 'slice-804-matching-debug-artifacts', 'matching-debug-artifacts.json');
    const artifacts = fixture.debug_artifacts;

    expect(artifacts.enabled).toBe(fixture.expected.enabled);
    expect(artifacts.owner_sets).toHaveLength(fixture.expected.owner_set_count);
    expect(artifacts.candidates).toHaveLength(fixture.expected.candidate_count);
    expect(artifacts.selected_matches).toHaveLength(fixture.expected.selected_count);
    expect(artifacts.rejected_matches).toHaveLength(fixture.expected.rejected_count);
    expect(artifacts.rejected_matches[0]?.reason).toBe(fixture.expected.first_rejection_reason);
  });

  it('conforms to the slice-805 fallback scopes fixture', () => {
    const fixture = readFixture<{
      fallback: FallbackScopeReport;
      expected: {
        scope_count: number;
        default_order: readonly string[];
        first_scope: string;
        last_scope: string;
        whole_file_requires_source_span: boolean;
      };
    }>('diagnostics', 'slice-805-fallback-scopes', 'fallback-scopes.json');
    const report = fixture.fallback;

    expect(report.scopes).toHaveLength(fixture.expected.scope_count);
    expect(report.default_order).toEqual(fixture.expected.default_order);
    expect(report.scopes[0]?.scope).toBe(fixture.expected.first_scope);
    expect(report.scopes.at(-1)?.scope).toBe(fixture.expected.last_scope);
    expect(report.scopes.at(-1)?.requires_source_span).toBe(
      fixture.expected.whole_file_requires_source_span
    );
  });

  it('conforms to the slice-806 conflict categories fixture', () => {
    const fixture = readFixture<{
      conflicts: ConflictCategoryReport;
      expected: {
        category_count: number;
        conflict_count: number;
        first_category: string;
        last_category: string;
        parse_limited_fallback_scope: string;
      };
    }>('diagnostics', 'slice-806-conflict-categories', 'conflict-categories.json');
    const report = fixture.conflicts;
    const parseLimited = report.conflicts.find((conflict) => conflict.category === 'parse_limited');

    expect(report.categories).toHaveLength(fixture.expected.category_count);
    expect(report.conflicts).toHaveLength(fixture.expected.conflict_count);
    expect(report.categories[0]).toBe(fixture.expected.first_category);
    expect(report.categories.at(-1)).toBe(fixture.expected.last_category);
    expect(parseLimited?.fallback_scope).toBe(fixture.expected.parse_limited_fallback_scope);
  });

  it('conforms to the slice-807 local line-based fallback fixture', () => {
    const fixture = readFixture<{
      fallback: LocalLineFallbackReport;
      expected: {
        strategy: string;
        scope: string;
        path: string;
        result: string;
        conflict_category: string;
        left_line_count: number;
        right_line_count: number;
      };
    }>('diagnostics', 'slice-807-local-line-based-fallback', 'local-line-based-fallback.json');
    const report = fixture.fallback;

    expect(report.strategy).toBe(fixture.expected.strategy);
    expect(report.scope).toBe(fixture.expected.scope);
    expect(report.path).toBe(fixture.expected.path);
    expect(report.result).toBe(fixture.expected.result);
    expect(report.conflict_category).toBe(fixture.expected.conflict_category);
    expect(report.left_span.end_line - report.left_span.start_line + 1).toBe(
      fixture.expected.left_line_count
    );
    expect(report.right_span.end_line - report.right_span.start_line + 1).toBe(
      fixture.expected.right_line_count
    );
  });

  it('conforms to the slice-808 conflict marker rendering fixture', () => {
    const fixture = readFixture<{
      rendering: ConflictMarkerRenderingReport;
      expected: {
        strategy: string;
        marker_size: number;
        path_label: string;
        include_base: boolean;
        starts_with: string;
        contains_base_marker: string;
        ends_with: string;
      };
    }>('diagnostics', 'slice-808-conflict-marker-rendering', 'conflict-marker-rendering.json');
    const report = fixture.rendering;

    expect(report.strategy).toBe(fixture.expected.strategy);
    expect(report.marker_size).toBe(fixture.expected.marker_size);
    expect(report.path_label).toBe(fixture.expected.path_label);
    expect(report.include_base).toBe(fixture.expected.include_base);
    expect(report.output.startsWith(fixture.expected.starts_with)).toBe(true);
    expect(report.output.includes(fixture.expected.contains_base_marker)).toBe(true);
    expect(report.output.endsWith(fixture.expected.ends_with)).toBe(true);
  });

  it('conforms to the slice-809 typed conflict handler extension points fixture', () => {
    const fixture = readFixture<{
      handlers: ConflictHandlerRegistryReport;
      expected: {
        handler_count: number;
        enabled_count: number;
        first_handler_category: string;
        second_handler_scope: string;
      };
    }>(
      'diagnostics',
      'slice-809-typed-conflict-handler-extension-points',
      'typed-conflict-handler-extension-points.json'
    );
    const report = fixture.handlers;
    const enabledCount = report.handlers.filter((handler) => handler.enabled).length;

    expect(report.handlers).toHaveLength(fixture.expected.handler_count);
    expect(enabledCount).toBe(fixture.expected.enabled_count);
    expect(report.handlers[0]?.conflict_category).toBe(fixture.expected.first_handler_category);
    expect(report.handlers[1]?.fallback_scope).toBe(fixture.expected.second_handler_scope);
  });

  it('conforms to the slice-810 generic conflict handler execution fixture', () => {
    const fixture = readFixture<{
      execution: GenericConflictHandlerExecution;
      expected: {
        case_count: number;
        resolved_count: number;
        first_handler_id: string;
        first_merged_child_count: number;
        second_handler_id: string;
        second_merged_member_count: number;
      };
    }>(
      'diagnostics',
      'slice-810-generic-conflict-handler-execution',
      'generic-conflict-handler-execution.json'
    );
    const execution = fixture.execution;
    const resolvedCount = execution.cases.filter(
      (handlerCase) => handlerCase.expected_result.resolved
    ).length;
    const results = execution.cases.map((handlerCase) =>
      executeGenericConflictHandler(handlerCase)
    );

    execution.cases.forEach((handlerCase, index) => {
      expect(results[index]).toEqual(handlerCase.expected_result);
    });

    expect(execution.cases).toHaveLength(fixture.expected.case_count);
    expect(resolvedCount).toBe(fixture.expected.resolved_count);
    expect(execution.cases[0]?.handler_id).toBe(fixture.expected.first_handler_id);
    expect(results[0]?.merged_children).toHaveLength(fixture.expected.first_merged_child_count);
    expect(execution.cases[1]?.handler_id).toBe(fixture.expected.second_handler_id);
    expect(results[1]?.merged_members).toHaveLength(fixture.expected.second_merged_member_count);
  });

  it('conforms to the slice-811 language profile handler registration fixture', () => {
    const fixture = readFixture<{
      profile_handlers: LanguageProfileHandlerRegistry;
      expected: {
        language: string;
        registration_count: number;
        enabled_count: number;
        roles: readonly string[];
        duplicate_member_handler: string;
      };
    }>(
      'diagnostics',
      'slice-811-language-profile-handler-registration',
      'language-profile-handler-registration.json'
    );
    const registry = fixture.profile_handlers;
    const enabledCount = registry.registrations.filter(
      (registration) => registration.enabled
    ).length;
    const roles = registry.registrations.map((registration) => registration.role);
    const duplicateMemberHandler = registry.registrations.find(
      (registration) => registration.role === 'duplicate_members'
    )?.handler_id;

    expect(registry.language).toBe(fixture.expected.language);
    expect(registry.registrations).toHaveLength(fixture.expected.registration_count);
    expect(enabledCount).toBe(fixture.expected.enabled_count);
    expect(roles).toEqual(fixture.expected.roles);
    expect(duplicateMemberHandler).toBe(fixture.expected.duplicate_member_handler);
  });

  it('conforms to the slice-812 fallback usage machine output fixture', () => {
    const fixture = readFixture<{
      fallback_usage: FallbackUsageReport;
      expected: {
        mode: string;
        quiet_by_default: boolean;
        fallback_count: number;
        conflict_count: number;
        stdout: string;
        stderr: string;
        exit_code: number;
        first_fallback_scope: string;
      };
    }>(
      'diagnostics',
      'slice-812-fallback-usage-machine-output',
      'fallback-usage-machine-output.json'
    );
    const report = fixture.fallback_usage;

    expect(report.mode).toBe(fixture.expected.mode);
    expect(report.quiet_by_default).toBe(fixture.expected.quiet_by_default);
    expect(report.machine_output.summary.fallback_count).toBe(fixture.expected.fallback_count);
    expect(report.machine_output.summary.conflict_count).toBe(fixture.expected.conflict_count);
    expect(report.git_driver_output.stdout).toBe(fixture.expected.stdout);
    expect(report.git_driver_output.stderr).toBe(fixture.expected.stderr);
    expect(report.git_driver_output.exit_code).toBe(fixture.expected.exit_code);
    expect(report.machine_output.fallbacks[0]?.scope).toBe(fixture.expected.first_fallback_scope);
  });

  it('conforms to the slice-813 render strategy metadata fixture', () => {
    const fixture = readFixture<{
      render_plan: RenderPlanReport;
      expected: {
        language: string;
        strategy_count: number;
        strategies: readonly string[];
        source_reuse_preserves_fragment: boolean;
        full_file_requires_reparse: boolean;
      };
    }>('diagnostics', 'slice-813-render-strategy-metadata', 'render-strategy-metadata.json');
    const report = fixture.render_plan;
    const strategies = report.strategies.map((strategy) => strategy.strategy);

    expect(report.language).toBe(fixture.expected.language);
    expect(report.strategies).toHaveLength(fixture.expected.strategy_count);
    expect(strategies).toEqual(fixture.expected.strategies);
    expect(report.strategies[0]?.preserves_source_fragment).toBe(
      fixture.expected.source_reuse_preserves_fragment
    );
    expect(report.strategies.at(-1)?.requires_reparse).toBe(
      fixture.expected.full_file_requires_reparse
    );
  });

  it('conforms to the slice-814 reparse after render verification fixture', () => {
    const fixture = readFixture<{
      render_verification: RenderVerificationReport;
      expected: {
        mode: string;
        language: string;
        attempted: boolean;
        passed: boolean;
        hard_gate: boolean;
        parse_error_count: number;
        render_strategy: string;
      };
    }>(
      'diagnostics',
      'slice-814-reparse-after-render-verification',
      'reparse-after-render-verification.json'
    );
    const report = fixture.render_verification;

    expect(report.mode).toBe(fixture.expected.mode);
    expect(report.language).toBe(fixture.expected.language);
    expect(report.attempted).toBe(fixture.expected.attempted);
    expect(report.passed).toBe(fixture.expected.passed);
    expect(report.hard_gate).toBe(fixture.expected.hard_gate);
    expect(report.parse_errors).toHaveLength(fixture.expected.parse_error_count);
    expect(report.render_strategy).toBe(fixture.expected.render_strategy);
  });

  it('conforms to the slice-815 formatting preservation metrics fixture', () => {
    const fixture = readFixture<{
      conformance_report: FormattingPreservationConformanceReport;
      expected: {
        suite: string;
        language: string;
        line_diff_size: number;
        character_diff_size: number;
        score: number;
      };
    }>(
      'diagnostics',
      'slice-815-formatting-preservation-metrics',
      'formatting-preservation-metrics.json'
    );
    const report = fixture.conformance_report;

    expect(report.suite).toBe(fixture.expected.suite);
    expect(report.language).toBe(fixture.expected.language);
    expect(report.formatting_metrics.expected_output_line_diff_size).toBe(
      fixture.expected.line_diff_size
    );
    expect(report.formatting_metrics.expected_output_character_diff_size).toBe(
      fixture.expected.character_diff_size
    );
    expect(report.formatting_metrics.formatting_preservation_score).toBe(fixture.expected.score);
  });

  it('conforms to the slice-816 formatting recommendation gate fixture', () => {
    const fixture = readFixture<{
      recommendation_gate: FormattingRecommendationGate;
      expected: {
        threshold: number;
        passed: boolean;
        line_weight: number;
        character_weight: number;
        score: number;
      };
    }>(
      'diagnostics',
      'slice-816-formatting-recommendation-gate',
      'formatting-recommendation-gate.json'
    );
    const gate = fixture.recommendation_gate;

    expect(gate.threshold).toBe(fixture.expected.threshold);
    expect(gate.passed).toBe(fixture.expected.passed);
    expect(gate.weights.expected_output_line_diff_size).toBe(fixture.expected.line_weight);
    expect(gate.weights.expected_output_character_diff_size).toBe(
      fixture.expected.character_weight
    );
    expect(gate.metrics.formatting_preservation_score).toBe(fixture.expected.score);
  });

  it('conforms to the slice-817 formatting hard gates fixture', () => {
    const fixture = readFixture<{
      hard_gate_report: FormattingHardGateReport;
      expected: {
        gate_count: number;
        all_passed: boolean;
        weighted_gate_count: number;
        first_gate: string;
        second_gate: string;
      };
    }>('diagnostics', 'slice-817-formatting-hard-gates', 'formatting-hard-gates.json');
    const report = fixture.hard_gate_report;
    const passedCount = report.gates.filter((gate) => gate.passed).length;
    const weightedCount = report.gates.filter((gate) => gate.weighted).length;

    expect(report.gates).toHaveLength(fixture.expected.gate_count);
    expect(passedCount === report.gates.length).toBe(fixture.expected.all_passed);
    expect(weightedCount).toBe(fixture.expected.weighted_gate_count);
    expect(report.gates[0]?.name).toBe(fixture.expected.first_gate);
    expect(report.gates[1]?.name).toBe(fixture.expected.second_gate);
  });

  it('conforms to the slice-818 secondary formatting metrics fixture', () => {
    const fixture = readFixture<{
      secondary_metrics: SecondaryFormattingMetricsReport;
      expected: {
        unchanged_line_churn: number;
        output_diff_size: number;
        source_fragment_retention: number;
        weighted: boolean;
      };
    }>(
      'diagnostics',
      'slice-818-secondary-formatting-metrics',
      'secondary-formatting-metrics.json'
    );
    const report = fixture.secondary_metrics;

    expect(report.unchanged_line_churn).toBe(fixture.expected.unchanged_line_churn);
    expect(report.output_diff_size).toBe(fixture.expected.output_diff_size);
    expect(report.source_fragment_retention).toBe(fixture.expected.source_fragment_retention);
    expect(report.weighted).toBe(fixture.expected.weighted);
  });

  it('conforms to the slice-819 token span preservation metrics fixture', () => {
    const fixture = readFixture<{
      token_span_metrics: TokenSpanPreservationMetricsReport;
      expected: {
        source_spans_available: boolean;
        token_preservation: number;
        span_preservation: number;
        weighted: boolean;
      };
    }>(
      'diagnostics',
      'slice-819-token-span-preservation-metrics',
      'token-span-preservation-metrics.json'
    );
    const report = fixture.token_span_metrics;

    expect(report.source_spans_available).toBe(fixture.expected.source_spans_available);
    expect(report.token_preservation).toBe(fixture.expected.token_preservation);
    expect(report.span_preservation).toBe(fixture.expected.span_preservation);
    expect(report.weighted).toBe(fixture.expected.weighted);
  });

  it('conforms to the slice-820 formatting edge fixtures fixture', () => {
    const fixture = readFixture<{
      fixture_suite: FormattingEdgeFixtureSuite;
      expected: {
        case_count: number;
        categories: readonly string[];
        conflict_marker_case_count: number;
      };
    }>('diagnostics', 'slice-820-formatting-edge-fixtures', 'formatting-edge-fixtures.json');
    const suite = fixture.fixture_suite;
    const categories = suite.cases.map((fixtureCase) => fixtureCase.category);
    const conflictMarkerCaseCount = suite.cases.filter(
      (fixtureCase) => fixtureCase.requires_conflict_markers
    ).length;

    expect(suite.cases).toHaveLength(fixture.expected.case_count);
    expect(categories).toEqual(fixture.expected.categories);
    expect(conflictMarkerCaseCount).toBe(fixture.expected.conflict_marker_case_count);
  });

  it('conforms to the slice-821 unsafe render fallback or failure fixture', () => {
    const fixture = readFixture<{
      render_safety: RenderSafetyReport;
      expected: {
        safe_to_render: boolean;
        allowed_outcomes: readonly string[];
        outcome: string;
        fallback_strategy: string;
        diagnostic_count: number;
      };
    }>(
      'diagnostics',
      'slice-821-unsafe-render-fallback-or-failure',
      'unsafe-render-fallback-or-failure.json'
    );
    const report = fixture.render_safety;

    expect(report.safe_to_render).toBe(fixture.expected.safe_to_render);
    expect(fixture.expected.allowed_outcomes).toContain(report.outcome);
    expect(report.outcome).toBe(fixture.expected.outcome);
    expect(report.fallback_strategy).toBe(fixture.expected.fallback_strategy);
    expect(report.diagnostics).toHaveLength(fixture.expected.diagnostic_count);
  });

  it('conforms to the slice-822 native provider metadata fixture', () => {
    const fixture = readFixture<{
      provider_metadata: NativeProviderMetadataReport;
      expected: {
        provider_id: string;
        family: string;
        host_language: string;
        target_language: string;
        parser_name: string;
        parse_error_behavior: string;
        source_span_support: string;
        render_support: string;
        semantic_role_support: string;
        retains_native_tree: boolean;
        metadata_policy: string;
      };
    }>('diagnostics', 'slice-822-native-provider-metadata', 'native-provider-metadata.json');
    const report = fixture.provider_metadata;

    expect(report.provider_id).toBe(fixture.expected.provider_id);
    expect(report.family).toBe(fixture.expected.family);
    expect(report.host_language).toBe(fixture.expected.host_language);
    expect(report.target_language).toBe(fixture.expected.target_language);
    expect(report.parser_name).toBe(fixture.expected.parser_name);
    expect(report.parse_error_behavior).toBe(fixture.expected.parse_error_behavior);
    expect(report.source_span_support).toBe(fixture.expected.source_span_support);
    expect(report.render_support).toBe(fixture.expected.render_support);
    expect(report.semantic_role_support).toBe(fixture.expected.semantic_role_support);
    expect(report.retains_native_tree).toBe(fixture.expected.retains_native_tree);
    expect(report.metadata_policy).toBe(fixture.expected.metadata_policy);
  });

  it('conforms to the slice-823 host language native provider contracts fixture', () => {
    const fixture = readFixture<{
      native_provider_contracts: HostLanguageNativeProviderContracts;
      expected: {
        provider_count: number;
        provider_ids: readonly string[];
        ruby_provider_count: number;
        first_provider_parser: string;
      };
    }>(
      'diagnostics',
      'slice-823-host-language-native-provider-contracts',
      'host-language-native-provider-contracts.json'
    );
    const contracts = fixture.native_provider_contracts;
    const providerIds = contracts.providers.map((provider) => provider.provider_id);
    const rubyProviderCount = contracts.providers.filter(
      (provider) => provider.host_language === 'ruby'
    ).length;

    expect(contracts.providers).toHaveLength(fixture.expected.provider_count);
    expect(providerIds).toEqual(fixture.expected.provider_ids);
    expect(rubyProviderCount).toBe(fixture.expected.ruby_provider_count);
    expect(contracts.providers[0]?.parser_name).toBe(fixture.expected.first_provider_parser);
  });

  it('conforms to the slice-824 Go native proving ground fixture', () => {
    const fixture = readFixture<{
      proving_ground: NativeProviderProvingGroundReport;
      expected: {
        language: string;
        provider_count: number;
        providers: readonly string[];
        checks: readonly string[];
      };
    }>('diagnostics', 'slice-824-go-native-proving-ground', 'go-native-proving-ground.json');
    const report = fixture.proving_ground;

    expect(report.language).toBe(fixture.expected.language);
    expect(report.providers).toHaveLength(fixture.expected.provider_count);
    expect(report.providers).toEqual(fixture.expected.providers);
    expect(report.checks).toEqual(fixture.expected.checks);
  });

  it('conforms to the slice-825 go-dst provider stack fixture', () => {
    const fixture = readFixture<{
      provider_stack: GoDSTProviderStackReport;
      expected: {
        provider_id: string;
        module: string;
        backend_family: string;
        language: string;
        comparison_count: number;
      };
    }>('diagnostics', 'slice-825-go-dst-provider-stack', 'go-dst-provider-stack.json');
    const report = fixture.provider_stack;

    expect(report.provider_id).toBe(fixture.expected.provider_id);
    expect(report.module).toBe(fixture.expected.module);
    expect(report.backend_family).toBe(fixture.expected.backend_family);
    expect(report.language).toBe(fixture.expected.language);
    expect(report.compares_with).toHaveLength(fixture.expected.comparison_count);
  });

  it('conforms to the slice-826 Go provider comparison fixture', () => {
    const fixture = readFixture<{
      comparison: GoProviderComparisonReport;
      expected: {
        language: string;
        provider_count: number;
        dimension_count: number;
        includes_backend_deficiencies: boolean;
      };
    }>('diagnostics', 'slice-826-go-provider-comparison', 'go-provider-comparison.json');
    const report = fixture.comparison;

    expect(report.language).toBe(fixture.expected.language);
    expect(report.providers).toHaveLength(fixture.expected.provider_count);
    expect(report.dimensions).toHaveLength(fixture.expected.dimension_count);
    expect(report.dimensions.includes('backend_deficiencies')).toBe(
      fixture.expected.includes_backend_deficiencies
    );
  });

  it('conforms to the slice-827 backend parity fixtures fixture', () => {
    const fixture = readFixture<{
      parity_suite: BackendParitySuite;
      expected: {
        language: string;
        case_count: number;
        native_providers: readonly string[];
        tree_sitter_provider: string;
        source_span_case_count: number;
      };
    }>('diagnostics', 'slice-827-backend-parity-fixtures', 'backend-parity-fixtures.json');
    const suite = fixture.parity_suite;
    const nativeProviders = suite.cases.map((parityCase) => parityCase.native_provider);
    const sourceSpanCaseCount = suite.cases.filter((parityCase) =>
      parityCase.dimensions.includes('source_spans')
    ).length;

    expect(suite.language).toBe(fixture.expected.language);
    expect(suite.cases).toHaveLength(fixture.expected.case_count);
    expect(nativeProviders).toEqual(fixture.expected.native_providers);
    expect(suite.cases[0]?.tree_sitter_provider).toBe(fixture.expected.tree_sitter_provider);
    expect(sourceSpanCaseCount).toBe(fixture.expected.source_span_case_count);
  });

  it('conforms to the slice-828 provider richness projection fixture', () => {
    const fixture = readFixture<{
      projection: ProviderRichnessProjection;
      expected: {
        provider_id: string;
        role_count: number;
        signature_kind: string;
        signature_name: string;
        requires_private_fields: boolean;
        private_metadata_namespace: string;
      };
    }>(
      'diagnostics',
      'slice-828-provider-richness-projection',
      'provider-richness-projection.json'
    );
    const projection = fixture.projection;

    expect(projection.provider_id).toBe(fixture.expected.provider_id);
    expect(projection.generic_roles).toHaveLength(fixture.expected.role_count);
    expect(projection.generic_signature.kind).toBe(fixture.expected.signature_kind);
    expect(projection.generic_signature.name).toBe(fixture.expected.signature_name);
    expect(projection.requires_private_fields).toBe(fixture.expected.requires_private_fields);
    expect(projection.private_metadata[fixture.expected.private_metadata_namespace]).toBeDefined();
  });

  it('conforms to the slice-829 backend gap conformance report fixture', () => {
    const fixture = readFixture<{
      report: BackendGapConformanceReport;
      expected: {
        language: string;
        provider_id: string;
        compared_provider_id: string;
        gap_count: number;
        fallback_count: number;
        silently_normalized: boolean;
        first_diagnostic_code: string;
      };
    }>(
      'diagnostics',
      'slice-829-backend-gap-conformance-report',
      'backend-gap-conformance-report.json'
    );
    const report = fixture.report;

    expect(report.language).toBe(fixture.expected.language);
    expect(report.provider_id).toBe(fixture.expected.provider_id);
    expect(report.compared_provider_id).toBe(fixture.expected.compared_provider_id);
    expect(report.gaps).toHaveLength(fixture.expected.gap_count);
    expect(report.summary.fallback_count).toBe(fixture.expected.fallback_count);
    expect(report.summary.silently_normalized).toBe(fixture.expected.silently_normalized);
    expect(report.gaps[0]?.diagnostic_code).toBe(fixture.expected.first_diagnostic_code);
  });

  it('conforms to the slice-901 false textual conflicts fixture', () => {
    const fixture = readFixture<{
      suite: FalseTextualConflictSuite;
      expected: {
        case_count: number;
        languages: readonly string[];
        categories: readonly string[];
        expected_unresolved_conflict_count: number;
      };
    }>('diagnostics', 'slice-901-false-textual-conflicts', 'false-textual-conflicts.json');
    const suite = fixture.suite;
    const languages = suite.cases.map((conflictCase) => conflictCase.language);
    const categories = suite.cases.map((conflictCase) => conflictCase.category);
    const unresolvedConflictCount = suite.cases.filter(
      (conflictCase) => conflictCase.expected_unresolved_conflict
    ).length;

    expect(suite.cases).toHaveLength(fixture.expected.case_count);
    expect(languages).toEqual(fixture.expected.languages);
    expect(categories).toEqual(fixture.expected.categories);
    expect(unresolvedConflictCount).toBe(fixture.expected.expected_unresolved_conflict_count);
  });

  it('conforms to the slice-902 git driver smoke fixtures fixture', () => {
    const fixture = readFixture<{
      suite: GitDriverSmokeSuite;
      expected: {
        driver_name: string;
        case_count: number;
        placeholder_set: readonly string[];
        updated_current_file_count: number;
      };
    }>('diagnostics', 'slice-902-git-driver-smoke-fixtures', 'git-driver-smoke-fixtures.json');
    const suite = fixture.suite;
    const firstCase = suite.cases[0];
    const placeholderSet = firstCase
      ? [
          firstCase.ancestor_placeholder,
          firstCase.current_placeholder,
          firstCase.other_placeholder,
          firstCase.path_placeholder
        ]
      : [];
    const updatedCurrentFileCount = suite.cases.filter(
      (smokeCase) => smokeCase.expected_current_file_updated
    ).length;

    expect(suite.driver_name).toBe(fixture.expected.driver_name);
    expect(suite.cases).toHaveLength(fixture.expected.case_count);
    expect(placeholderSet).toEqual(fixture.expected.placeholder_set);
    expect(updatedCurrentFileCount).toBe(fixture.expected.updated_current_file_count);
  });

  it('conforms to the slice-903 diff driver smoke fixtures fixture', () => {
    const fixture = readFixture<{
      suite: DiffDriverSmokeSuite;
      expected: {
        driver_name: string;
        case_count: number;
        argument_counts: readonly number[];
        structured_diff_count: number;
        reviewable_output_case_count: number;
        real_source_pair_count: number;
      };
    }>('diagnostics', 'slice-903-diff-driver-smoke-fixtures', 'diff-driver-smoke-fixtures.json');
    const suite = fixture.suite;
    const argumentCounts = suite.cases.map((smokeCase) => smokeCase.argument_count);
    const structuredDiffCount = suite.cases.filter(
      (smokeCase) => smokeCase.expected_output_kind === 'structured_diff'
    ).length;
    const reviewableOutputCaseCount = suite.cases.filter(
      (smokeCase) => smokeCase.expected_output_fragments.length > 0
    ).length;

    expect(suite.driver_name).toBe(fixture.expected.driver_name);
    expect(suite.cases).toHaveLength(fixture.expected.case_count);
    expect(argumentCounts).toEqual(fixture.expected.argument_counts);
    expect(structuredDiffCount).toBe(fixture.expected.structured_diff_count);
    expect(reviewableOutputCaseCount).toBe(fixture.expected.reviewable_output_case_count);
    expect(fixture.suite.real_source_pairs).toHaveLength(fixture.expected.real_source_pair_count);
  });

  it('conforms to the slice-904 performance guardrails fixture', () => {
    const fixture = readFixture<{
      guardrails: PerformanceGuardrails;
      expected: {
        max_bytes: number;
        max_nodes: number;
        max_match_candidates: number;
        timeout_ms: number;
        timeout_code: string;
        fallback: string;
      };
    }>('diagnostics', 'slice-904-performance-guardrails', 'performance-guardrails.json');
    const guardrails = fixture.guardrails;

    expect(guardrails.max_bytes).toBe(fixture.expected.max_bytes);
    expect(guardrails.max_nodes).toBe(fixture.expected.max_nodes);
    expect(guardrails.max_match_candidates).toBe(fixture.expected.max_match_candidates);
    expect(guardrails.timeout_ms).toBe(fixture.expected.timeout_ms);
    expect(guardrails.timeout_diagnostic.code).toBe(fixture.expected.timeout_code);
    expect(guardrails.timeout_diagnostic.fallback).toBe(fixture.expected.fallback);
  });

  it('conforms to the slice-905 profile conformance reports fixture', () => {
    const fixture = readFixture<{
      report: ProfileConformanceReport;
      expected: {
        profile: string;
        enabled_rule_count: number;
        skipped_rule_count: number;
        fallback_count: number;
        unresolved_conflict_count: number;
        skipped_rule: string;
      };
    }>('diagnostics', 'slice-905-profile-conformance-reports', 'profile-conformance-reports.json');
    const report = fixture.report;

    expect(report.profile).toBe(fixture.expected.profile);
    expect(report.enabled_rules).toHaveLength(fixture.expected.enabled_rule_count);
    expect(report.skipped_rules).toHaveLength(fixture.expected.skipped_rule_count);
    expect(report.fallback_count).toBe(fixture.expected.fallback_count);
    expect(report.unresolved_conflict_count).toBe(fixture.expected.unresolved_conflict_count);
    expect(report.skipped_rules[0]?.rule).toBe(fixture.expected.skipped_rule);
  });

  it('conforms to the slice-02 diagnostic vocabulary fixture', () => {
    const fixture = readFixture<DiagnosticFixture>(
      ...diagnosticsFixturePath('diagnostic_vocabulary')
    );

    const severities: DiagnosticSeverity[] = ['info', 'warning', 'error'];
    const categories: DiagnosticCategory[] = [
      'parse_error',
      'destination_parse_error',
      'unsupported_feature',
      'unsafe_source_range',
      'fallback_applied',
      'ambiguity',
      'assumed_default',
      'configuration_error',
      'replay_rejected'
    ];

    expect(severities).toEqual(fixture.severities);
    expect(categories).toEqual(fixture.categories);
  });

  it('conforms to the slice-17 policy vocabulary fixture', () => {
    const fixture = readFixture<PolicyFixture>(...diagnosticsFixturePath('policy_vocabulary'));

    const surfaces: PolicySurface[] = ['fallback', 'array'];
    const policies: PolicyReference[] = [
      {
        surface: 'fallback',
        name: 'trailing_comma_destination_fallback'
      },
      {
        surface: 'array',
        name: 'destination_preferred_array'
      }
    ];

    expect(surfaces).toEqual(fixture.surfaces);
    expect(policies).toEqual(fixture.policies);
  });

  it('conforms to the slice-18 policy reporting fixture', () => {
    const fixture = readFixture<PolicyReportingFixture>(
      ...diagnosticsFixturePath('policy_reporting')
    );

    const mergePolicies: PolicyReference[] = [
      {
        surface: 'array',
        name: 'destination_preferred_array'
      },
      {
        surface: 'fallback',
        name: 'trailing_comma_destination_fallback'
      }
    ];

    expect(mergePolicies).toEqual(fixture.merge_policies);
  });

  it('conforms to the slice-22 shared family feature profile fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const fixture = readFixture<FamilyFeatureProfileFixture>(
      ...((conformanceFixturePath(manifest, 'diagnostics', 'shared_family_feature_profile') ??
        []) as string[])
    );

    const featureProfile: FamilyFeatureProfile = {
      family: 'example',
      supportedDialects: ['alpha', 'beta'],
      supportedPolicies: [
        {
          surface: 'array',
          name: 'destination_preferred_array'
        }
      ]
    };

    expect({
      family: featureProfile.family,
      supported_dialects: featureProfile.supportedDialects,
      supported_policies: featureProfile.supportedPolicies
    }).toEqual(fixture.feature_profile);
  });

  it('conforms to the slice-908 language backend profile schema fixture', () => {
    const fixture = readFixture<LanguageBackendProfileSchemaFixture>(
      'diagnostics',
      'slice-908-language-backend-profile-schema',
      'language-backend-profile-schema.json'
    );

    expect(fixture.profile.profile_id).toBe(fixture.expected.profile_id);
    expect(fixture.profile.family).toBe(fixture.expected.family);
    expect(fixture.profile.backends[0]?.backend).toBe(fixture.expected.default_backend);
    expect(fixture.profile.git_attributes.language_attributes[0]).toBe(
      fixture.expected.primary_language_attribute
    );
    expect(fixture.profile.rules.signatures[0]?.name).toBe(fixture.expected.first_signature);
    expect(fixture.profile.rules.commutative_parents[0]?.selector).toBe(
      fixture.expected.first_commutative_parent
    );
  });

  it('conforms to the slice-909 profile validation fixture', () => {
    const fixture = readFixture<ProfileValidationFixture>(
      'diagnostics',
      'slice-909-profile-validation',
      'profile-validation.json'
    );

    const structural = validateLanguageBackendProfile(fixture.structural_profile);
    expect(sortedProfileValidationMessages(structural.errors)).toEqual(
      [...fixture.expected.structural_errors].sort()
    );

    const exhaustive = validateLanguageBackendProfile(
      fixture.unknown_selector_profile,
      fixture.backend_metadata
    );
    expect(sortedProfileValidationMessages(exhaustive.errors)).toEqual(
      [...fixture.expected.exhaustive_backend_errors].sort()
    );

    const partial = validateLanguageBackendProfile(
      fixture.unknown_selector_profile,
      fixture.partial_backend_metadata
    );
    expect(partial.errors).toHaveLength(0);
    expect(sortedProfileValidationMessages(partial.warnings)).toEqual(
      [...fixture.expected.partial_backend_warnings].sort()
    );
  });

  it('conforms to the slice-910 active profile reporting fixture', () => {
    const fixture = readFixture<ActiveProfileReportingFixture>(
      'diagnostics',
      'slice-910-active-profile-reporting',
      'active-profile-reporting.json'
    );

    expect(fixture.active_profile.profile_id).toBe(fixture.expected.profile_id);
    expect(fixture.active_profile.family).toBe(fixture.expected.family);
    expect(fixture.active_profile.backend).toBe(fixture.expected.backend);
    expect(fixture.active_profile.parser).toBe(fixture.expected.parser);
    expect(fixture.active_profile.rule_counts.signatures).toBe(fixture.expected.signature_count);
    expect(fixture.active_profile.validation.ok).toBe(fixture.expected.validation_ok);
    expect(fixture.conformance_report.active_profile?.profile_id).toBe(fixture.expected.profile_id);
    expect(fixture.debug_output.mode).toBe(fixture.expected.debug_mode);
    expect(fixture.debug_output.active_profile.profile_id).toBe(fixture.expected.profile_id);
  });

  it('conforms to the slice-911 profile promotion report fixture', () => {
    const fixture = readFixture<ProfilePromotionReportFixture>(
      'diagnostics',
      'slice-911-profile-promotion-report',
      'profile-promotion-report.json'
    );

    expect(fixture.report.profile_id).toBe(fixture.expected.profile_id);
    expect(fixture.report.status).toBe(fixture.expected.recommended_status);
    expect(fixture.report.hard_gates).toHaveLength(fixture.expected.hard_gate_count);
    expect(fixture.report.metrics.required_fixture_count).toBe(
      fixture.expected.required_fixture_count
    );
    expect(fixture.report.metrics.formatting_threshold).toBe(fixture.expected.formatting_threshold);
    expect(fixture.report.active_profile?.profile_id).toBe(fixture.expected.profile_id);
    expect(fixture.blocked_report.status).toBe(fixture.expected.blocked_status);
    expect(fixture.blocked_report.blocking_reasons).toHaveLength(
      fixture.expected.blocking_reason_count
    );
  });

  it('conforms to the slice-912 profile promotion policy fixture', () => {
    const fixture = readFixture<ProfilePromotionPolicyFixture>(
      'diagnostics',
      'slice-912-profile-promotion-policy',
      'profile-promotion-policy.json'
    );
    const recommendedEligible = fixture.policy.profiles.filter((entry) =>
      entry.eligible_statuses.includes('recommended')
    ).length;
    const defaultEligible = fixture.policy.profiles.filter((entry) =>
      entry.eligible_statuses.includes('default')
    ).length;
    const sourceSubprofiles = fixture.policy.profiles.filter(
      (entry) => entry.scope === 'source_subprofile'
    ).length;
    const jsonPolicy = fixture.policy.profiles.find(
      (entry) => entry.profile_id === promotionProfileJsonKeyedObject
    );
    const rubyPolicy = fixture.policy.profiles.find(
      (entry) => entry.profile_id === promotionProfileRubyGemspecDependencyDeclarations
    );

    expect(fixture.policy.policy_id).toBe(fixture.expected.policy_id);
    expect(fixture.policy.profiles).toHaveLength(fixture.expected.profile_count);
    expect(fixture.policy.global_hard_gates).toHaveLength(fixture.expected.global_hard_gate_count);
    expect(recommendedEligible).toBe(fixture.expected.recommended_eligible_count);
    expect(defaultEligible).toBe(fixture.expected.default_eligible_count);
    expect(sourceSubprofiles).toBe(fixture.expected.source_subprofile_count);
    expect(jsonPolicy?.recommendation_gate.requires_cross_implementation_parity).toBe(
      fixture.expected.json_requires_cross_implementation_parity
    );
    expect(rubyPolicy?.recommendation_gate.requires_backend_parity).toBe(
      fixture.expected.ruby_requires_backend_parity
    );
    expect(jsonPolicy?.recommendation_gate.formatting_threshold).toBe(
      fixture.expected.formatting_threshold
    );
    expect(initialProfilePromotionPolicy()).toEqual(fixture.policy);
  });

  it('conforms to the slice-913 profile promotion evaluation fixture', () => {
    const fixture = readFixture<ProfilePromotionEvaluationFixture>(
      'diagnostics',
      'slice-913-profile-promotion-evaluation',
      'profile-promotion-evaluation.json'
    );

    const recommended = evaluateProfilePromotion(fixture.policy, fixture.recommended_report);
    expect(recommended.status).toBe(fixture.expected.recommended_status);
    expect(recommended.blocking_reasons).toHaveLength(
      fixture.expected.recommended_blocking_reason_count
    );

    const blocked = evaluateProfilePromotion(fixture.policy, fixture.blocked_report);
    expect(blocked.status).toBe(fixture.expected.blocked_status);
    expect(blocked.blocking_reasons).toHaveLength(fixture.expected.blocked_blocking_reason_count);
    expect(blocked.blocking_reasons[0]).toBe(fixture.expected.first_blocking_reason);

    const unknown = evaluateProfilePromotion(fixture.policy, {
      ...fixture.recommended_report,
      profile_id: 'unknown.profile'
    });
    expect(unknown.status).toBe(fixture.expected.unknown_profile_status);
  });

  it('conforms to the slice-914 profile selection enforcement fixture', () => {
    const fixture = readFixture<ProfileSelectionEnforcementFixture>(
      'diagnostics',
      'slice-914-profile-selection-enforcement',
      'profile-selection-enforcement.json'
    );

    const advisory = evaluateProfileSelectionRequirement(
      fixture.advisory_requirement,
      fixture.active_profile,
      fixture.available_evaluation
    );
    expect(advisory.allowed).toBe(fixture.expected.advisory_allowed);
    expect(advisory.satisfied).toBe(fixture.expected.advisory_satisfied);
    expect(advisory.enforced).toBe(fixture.expected.advisory_enforced);
    expect(advisory.rejection_code).toBe(fixture.expected.advisory_rejection_code);

    const required = evaluateProfileSelectionRequirement(
      fixture.required_requirement,
      fixture.active_profile,
      fixture.available_evaluation
    );
    expect(required.allowed).toBe(fixture.expected.required_allowed);
    expect(required.satisfied).toBe(fixture.expected.required_satisfied);
    expect(required.enforced).toBe(fixture.expected.required_enforced);
    expect(required.rejection_code).toBe(fixture.expected.required_rejection_code);
    expect(required.blocking_reasons[0]).toBe(fixture.expected.required_first_blocking_reason);

    const satisfied = evaluateProfileSelectionRequirement(
      fixture.satisfied_requirement,
      fixture.active_profile,
      fixture.recommended_evaluation
    );
    expect(satisfied.allowed).toBe(fixture.expected.satisfied_allowed);
    expect(satisfied.satisfied).toBe(fixture.expected.satisfied_satisfied);
    expect(satisfied.enforced).toBe(fixture.expected.satisfied_enforced);
    expect(satisfied.rejection_code).toBe(fixture.expected.satisfied_rejection_code);
    expect(satisfied.blocking_reasons).toHaveLength(0);
  });

  it('conforms to the template source path mapping fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const fixture = readFixture<TemplateSourcePathMappingFixture>(
      ...((conformanceFixturePath(manifest, 'diagnostics', 'template_source_path_mapping') ??
        []) as string[])
    );

    for (const testCase of fixture.cases) {
      expect(normalizeTemplateSourcePath(testCase.template_source_path)).toBe(
        testCase.expected_destination_path
      );
    }
  });

  it('conforms to the template target classification fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const fixture = readFixture<TemplateTargetClassificationFixture>(
      ...((conformanceFixturePath(manifest, 'diagnostics', 'template_target_classification') ??
        []) as string[])
    );

    for (const testCase of fixture.cases) {
      const actual = classifyTemplateTargetPath(testCase.destination_path);
      expect({
        destination_path: actual.destinationPath,
        file_type: actual.fileType,
        family: actual.family,
        dialect: actual.dialect
      }).toEqual(testCase.expected);
    }
  });

  it('conforms to the template destination mapping fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const fixture = readFixture<TemplateDestinationMappingFixture>(
      ...((conformanceFixturePath(manifest, 'diagnostics', 'template_destination_mapping') ??
        []) as string[])
    );

    for (const testCase of fixture.cases) {
      expect(
        resolveTemplateDestinationPath(testCase.logical_destination_path, {
          projectName: testCase.context.project_name
        })
      ).toBe(testCase.expected_destination_path ?? undefined);
    }
  });

  it('conforms to the template strategy selection fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const fixture = readFixture<TemplateStrategySelectionFixture>(
      ...((conformanceFixturePath(manifest, 'diagnostics', 'template_strategy_selection') ??
        []) as string[])
    );

    for (const testCase of fixture.cases) {
      expect(
        selectTemplateStrategy(
          testCase.destination_path,
          testCase.default_strategy,
          testCase.overrides
        )
      ).toBe(testCase.expected_strategy);
    }
  });

  it('conforms to the template token keys fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const fixture = readFixture<TemplateTokenKeysFixture>(
      ...((conformanceFixturePath(manifest, 'diagnostics', 'template_token_keys') ??
        []) as string[])
    );

    for (const testCase of fixture.cases) {
      const config = testCase.config
        ? ({
            pre: testCase.config.pre,
            post: testCase.config.post,
            separators: testCase.config.separators,
            minSegments: testCase.config.min_segments,
            maxSegments: testCase.config.max_segments,
            segmentPattern: testCase.config.segment_pattern
          } satisfies TemplateTokenConfig)
        : undefined;
      expect(templateTokenKeys(testCase.content, config)).toEqual(testCase.expected_token_keys);
    }
  });

  it('conforms to the template entry plan fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const fixture = readFixture<TemplateEntryPlanFixture>(
      ...((conformanceFixturePath(manifest, 'diagnostics', 'template_entry_plan') ??
        []) as string[])
    );

    const actual = planTemplateEntries(
      fixture.template_source_paths,
      { projectName: fixture.context.project_name },
      fixture.default_strategy,
      fixture.overrides
    );

    expect(
      actual.map((entry) => ({
        template_source_path: entry.templateSourcePath,
        logical_destination_path: entry.logicalDestinationPath,
        destination_path: entry.destinationPath ?? null,
        classification: {
          destination_path: entry.classification.destinationPath,
          file_type: entry.classification.fileType,
          family: entry.classification.family,
          dialect: entry.classification.dialect
        },
        strategy: entry.strategy,
        action: entry.action
      }))
    ).toEqual(fixture.expected_entries);
  });

  it('conforms to the template entry token state fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const fixture = readFixture<TemplateEntryTokenStateFixture>(
      ...((conformanceFixturePath(manifest, 'diagnostics', 'template_entry_token_state') ??
        []) as string[])
    );

    const actual = enrichTemplatePlanEntriesWithTokenState(
      fixture.planned_entries.map((entry) => ({
        templateSourcePath: entry.template_source_path,
        logicalDestinationPath: entry.logical_destination_path,
        destinationPath: entry.destination_path ?? undefined,
        classification: {
          destinationPath: entry.classification.destination_path,
          fileType: entry.classification.file_type,
          family: entry.classification.family,
          dialect: entry.classification.dialect
        },
        strategy: entry.strategy,
        action: entry.action,
        destinationExists: entry.destination_exists,
        writeAction: entry.write_action
      })),
      fixture.template_contents,
      fixture.replacements
    );

    expect(
      actual.map((entry) => ({
        template_source_path: entry.templateSourcePath,
        logical_destination_path: entry.logicalDestinationPath,
        destination_path: entry.destinationPath ?? null,
        classification: {
          destination_path: entry.classification.destinationPath,
          file_type: entry.classification.fileType,
          family: entry.classification.family,
          dialect: entry.classification.dialect
        },
        strategy: entry.strategy,
        action: entry.action,
        destination_exists: entry.destinationExists,
        write_action: entry.writeAction,
        token_keys: entry.tokenKeys,
        unresolved_token_keys: entry.unresolvedTokenKeys,
        token_resolution_required: entry.tokenResolutionRequired,
        blocked: entry.blocked,
        block_reason: entry.blockReason ?? null
      }))
    ).toEqual(fixture.expected_entries);
  });

  it('conforms to the template entry prepared content fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const fixture = readFixture<TemplateEntryPreparedContentFixture>(
      ...((conformanceFixturePath(manifest, 'diagnostics', 'template_entry_prepared_content') ??
        []) as string[])
    );

    const actual = prepareTemplateEntries(
      fixture.planned_entries.map((entry) => ({
        templateSourcePath: entry.template_source_path,
        logicalDestinationPath: entry.logical_destination_path,
        destinationPath: entry.destination_path ?? undefined,
        classification: {
          destinationPath: entry.classification.destination_path,
          fileType: entry.classification.file_type,
          family: entry.classification.family,
          dialect: entry.classification.dialect
        },
        strategy: entry.strategy,
        action: entry.action,
        destinationExists: entry.destination_exists,
        writeAction: entry.write_action,
        tokenKeys: entry.token_keys,
        unresolvedTokenKeys: entry.unresolved_token_keys,
        tokenResolutionRequired: entry.token_resolution_required,
        blocked: entry.blocked,
        blockReason: entry.block_reason ?? undefined
      })),
      fixture.template_contents,
      fixture.replacements
    );

    expect(
      actual.map((entry) => ({
        template_source_path: entry.templateSourcePath,
        logical_destination_path: entry.logicalDestinationPath,
        destination_path: entry.destinationPath ?? null,
        classification: {
          destination_path: entry.classification.destinationPath,
          file_type: entry.classification.fileType,
          family: entry.classification.family,
          dialect: entry.classification.dialect
        },
        strategy: entry.strategy,
        action: entry.action,
        destination_exists: entry.destinationExists,
        write_action: entry.writeAction,
        token_keys: entry.tokenKeys,
        unresolved_token_keys: entry.unresolvedTokenKeys,
        token_resolution_required: entry.tokenResolutionRequired,
        blocked: entry.blocked,
        block_reason: entry.blockReason ?? null,
        template_content: entry.templateContent,
        prepared_template_content: entry.preparedTemplateContent ?? null,
        preparation_action: entry.preparationAction
      }))
    ).toEqual(fixture.expected_entries);
  });

  it('conforms to the template execution plan fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const fixture = readFixture<TemplateExecutionPlanFixture>(
      ...((conformanceFixturePath(manifest, 'diagnostics', 'template_execution_plan') ??
        []) as string[])
    );

    const actual = planTemplateExecution(
      fixture.prepared_entries.map((entry) => ({
        templateSourcePath: entry.template_source_path,
        logicalDestinationPath: entry.logical_destination_path,
        destinationPath: entry.destination_path ?? undefined,
        classification: {
          destinationPath: entry.classification.destination_path,
          fileType: entry.classification.file_type,
          family: entry.classification.family,
          dialect: entry.classification.dialect
        },
        strategy: entry.strategy,
        action: entry.action,
        destinationExists: entry.destination_exists,
        writeAction: entry.write_action,
        tokenKeys: entry.token_keys,
        unresolvedTokenKeys: entry.unresolved_token_keys,
        tokenResolutionRequired: entry.token_resolution_required,
        blocked: entry.blocked,
        blockReason: entry.block_reason ?? undefined,
        templateContent: entry.template_content,
        preparedTemplateContent: entry.prepared_template_content ?? undefined,
        preparationAction: entry.preparation_action
      })),
      fixture.destination_contents
    );

    expect(
      actual.map((entry) => ({
        template_source_path: entry.templateSourcePath,
        logical_destination_path: entry.logicalDestinationPath,
        destination_path: entry.destinationPath ?? null,
        classification: {
          destination_path: entry.classification.destinationPath,
          file_type: entry.classification.fileType,
          family: entry.classification.family,
          dialect: entry.classification.dialect
        },
        strategy: entry.strategy,
        action: entry.action,
        destination_exists: entry.destinationExists,
        write_action: entry.writeAction,
        token_keys: entry.tokenKeys,
        unresolved_token_keys: entry.unresolvedTokenKeys,
        token_resolution_required: entry.tokenResolutionRequired,
        blocked: entry.blocked,
        block_reason: entry.blockReason ?? null,
        template_content: entry.templateContent,
        prepared_template_content: entry.preparedTemplateContent ?? null,
        preparation_action: entry.preparationAction,
        execution_action: entry.executionAction,
        ready: entry.ready,
        destination_content: entry.destinationContent ?? null
      }))
    ).toEqual(fixture.expected_entries);
  });

  it('conforms to the mini template tree plan fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const fixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_plan'
    ) ?? []) as string[];
    const fixture = readFixture<MiniTemplateTreePlanFixture>(...fixturePath);
    const fixtureDir = path.resolve(process.cwd(), '..', 'fixtures', ...fixturePath.slice(0, -1));
    const templateContents = readRelativeFileTree(path.join(fixtureDir, 'template'));
    const destinationContents = readRelativeFileTree(path.join(fixtureDir, 'destination'));
    const templateSourcePaths = Object.keys(templateContents).sort();
    const existingDestinationPaths = Object.keys(destinationContents).sort();

    const actual = planTemplateTreeExecution(
      templateSourcePaths,
      templateContents,
      existingDestinationPaths,
      destinationContents,
      { projectName: fixture.context.project_name },
      fixture.default_strategy,
      fixture.overrides,
      fixture.replacements
    );

    expect(
      actual.map((entry) => ({
        template_source_path: entry.templateSourcePath,
        logical_destination_path: entry.logicalDestinationPath,
        destination_path: entry.destinationPath ?? null,
        classification: {
          destination_path: entry.classification.destinationPath,
          file_type: entry.classification.fileType,
          family: entry.classification.family,
          dialect: entry.classification.dialect
        },
        strategy: entry.strategy,
        action: entry.action,
        destination_exists: entry.destinationExists,
        write_action: entry.writeAction,
        token_keys: entry.tokenKeys,
        unresolved_token_keys: entry.unresolvedTokenKeys,
        token_resolution_required: entry.tokenResolutionRequired,
        blocked: entry.blocked,
        block_reason: entry.blockReason ?? null,
        template_content: entry.templateContent,
        prepared_template_content: entry.preparedTemplateContent ?? null,
        preparation_action: entry.preparationAction,
        execution_action: entry.executionAction,
        ready: entry.ready,
        destination_content: entry.destinationContent ?? null
      }))
    ).toEqual(fixture.expected_entries);
  });

  it('conforms to the mini template tree preview fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const planFixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_plan'
    ) ?? []) as string[];
    const previewFixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_preview'
    ) ?? []) as string[];
    const planFixture = readFixture<MiniTemplateTreePlanFixture>(...planFixturePath);
    const previewFixture = readFixture<MiniTemplateTreePreviewFixture>(...previewFixturePath);
    const fixtureDir = path.resolve(
      process.cwd(),
      '..',
      'fixtures',
      ...planFixturePath.slice(0, -1)
    );
    const templateContents = readRelativeFileTree(path.join(fixtureDir, 'template'));
    const destinationContents = readRelativeFileTree(path.join(fixtureDir, 'destination'));
    const templateSourcePaths = Object.keys(templateContents).sort();
    const existingDestinationPaths = Object.keys(destinationContents).sort();

    const executionPlan = planTemplateTreeExecution(
      templateSourcePaths,
      templateContents,
      existingDestinationPaths,
      destinationContents,
      { projectName: planFixture.context.project_name },
      planFixture.default_strategy,
      planFixture.overrides,
      planFixture.replacements
    );
    const preview = previewTemplateExecution(executionPlan);

    expect({
      result_files: preview.resultFiles,
      created_paths: preview.createdPaths,
      updated_paths: preview.updatedPaths,
      kept_paths: preview.keptPaths,
      blocked_paths: preview.blockedPaths,
      omitted_paths: preview.omittedPaths
    }).toEqual(previewFixture.expected_preview);
  });

  it('conforms to the mini template tree apply fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const planFixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_plan'
    ) ?? []) as string[];
    const applyFixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_apply'
    ) ?? []) as string[];
    const planFixture = readFixture<MiniTemplateTreePlanFixture>(...planFixturePath);
    const applyFixture = readFixture<MiniTemplateTreeApplyFixture>(...applyFixturePath);
    const fixtureDir = path.resolve(
      process.cwd(),
      '..',
      'fixtures',
      ...planFixturePath.slice(0, -1)
    );
    const templateContents = readRelativeFileTree(path.join(fixtureDir, 'template'));
    const destinationContents = readRelativeFileTree(path.join(fixtureDir, 'destination'));
    const templateSourcePaths = Object.keys(templateContents).sort();
    const existingDestinationPaths = Object.keys(destinationContents).sort();

    const executionPlan = planTemplateTreeExecution(
      templateSourcePaths,
      templateContents,
      existingDestinationPaths,
      destinationContents,
      { projectName: planFixture.context.project_name },
      planFixture.default_strategy,
      planFixture.overrides,
      planFixture.replacements
    );

    const actual = applyTemplateExecution(executionPlan, (entry) => {
      const fixtureResult = applyFixture.merge_results[entry.destinationPath ?? ''];
      return {
        ok: fixtureResult.ok,
        diagnostics: fixtureResult.diagnostics.map((diagnostic) => normalizeDiagnostic(diagnostic)),
        output: fixtureResult.output ?? undefined,
        policies: fixtureResult.policies
      };
    });

    expect({
      result_files: actual.resultFiles,
      created_paths: actual.createdPaths,
      updated_paths: actual.updatedPaths,
      kept_paths: actual.keptPaths,
      blocked_paths: actual.blockedPaths,
      omitted_paths: actual.omittedPaths,
      diagnostics: actual.diagnostics
    }).toEqual({
      result_files: applyFixture.expected_result.result_files,
      created_paths: applyFixture.expected_result.created_paths,
      updated_paths: applyFixture.expected_result.updated_paths,
      kept_paths: applyFixture.expected_result.kept_paths,
      blocked_paths: applyFixture.expected_result.blocked_paths,
      omitted_paths: applyFixture.expected_result.omitted_paths,
      diagnostics: applyFixture.expected_result.diagnostics.map((diagnostic) =>
        normalizeDiagnostic(diagnostic)
      )
    });
  });

  it('conforms to the mini template tree convergence fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const planFixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_plan'
    ) ?? []) as string[];
    const applyFixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_apply'
    ) ?? []) as string[];
    const convergenceFixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_convergence'
    ) ?? []) as string[];
    const planFixture = readFixture<MiniTemplateTreePlanFixture>(...planFixturePath);
    const applyFixture = readFixture<MiniTemplateTreeApplyFixture>(...applyFixturePath);
    const convergenceFixture = readFixture<MiniTemplateTreeConvergenceFixture>(
      ...convergenceFixturePath
    );
    const fixtureDir = path.resolve(
      process.cwd(),
      '..',
      'fixtures',
      ...planFixturePath.slice(0, -1)
    );
    const templateContents = readRelativeFileTree(path.join(fixtureDir, 'template'));
    const destinationContents = readRelativeFileTree(path.join(fixtureDir, 'destination'));
    const templateSourcePaths = Object.keys(templateContents).sort();
    const existingDestinationPaths = Object.keys(destinationContents).sort();

    const executionPlan = planTemplateTreeExecution(
      templateSourcePaths,
      templateContents,
      existingDestinationPaths,
      destinationContents,
      { projectName: planFixture.context.project_name },
      planFixture.default_strategy,
      planFixture.overrides,
      planFixture.replacements
    );
    const applyResult = applyTemplateExecution(executionPlan, (entry) => {
      const fixtureResult = applyFixture.merge_results[entry.destinationPath ?? ''];
      return {
        ok: fixtureResult.ok,
        diagnostics: fixtureResult.diagnostics.map((diagnostic) => normalizeDiagnostic(diagnostic)),
        output: fixtureResult.output ?? undefined,
        policies: fixtureResult.policies
      };
    });

    expect(
      evaluateTemplateTreeConvergence(
        templateSourcePaths,
        templateContents,
        applyResult.resultFiles,
        { projectName: planFixture.context.project_name },
        planFixture.default_strategy,
        planFixture.overrides,
        convergenceFixture.replacements
      )
    ).toEqual({
      converged: convergenceFixture.expected.converged,
      pendingPaths: convergenceFixture.expected.pending_paths
    });
  });

  it('conforms to the mini template tree run fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const planFixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_plan'
    ) ?? []) as string[];
    const runFixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_run'
    ) ?? []) as string[];
    const planFixture = readFixture<MiniTemplateTreePlanFixture>(...planFixturePath);
    const runFixture = readFixture<MiniTemplateTreeRunFixture>(...runFixturePath);
    const fixtureDir = path.resolve(
      process.cwd(),
      '..',
      'fixtures',
      ...planFixturePath.slice(0, -1)
    );
    const templateContents = readRelativeFileTree(path.join(fixtureDir, 'template'));
    const destinationContents = readRelativeFileTree(path.join(fixtureDir, 'destination'));
    const templateSourcePaths = Object.keys(templateContents).sort();

    const actual: TemplateTreeRunResult = runTemplateTreeExecution(
      templateSourcePaths,
      templateContents,
      destinationContents,
      { projectName: planFixture.context.project_name },
      planFixture.default_strategy,
      planFixture.overrides,
      planFixture.replacements,
      (entry) => {
        const fixtureResult = runFixture.merge_results[entry.destinationPath ?? ''];
        return {
          ok: fixtureResult.ok,
          diagnostics: fixtureResult.diagnostics.map((diagnostic) =>
            normalizeDiagnostic(diagnostic)
          ),
          output: fixtureResult.output ?? undefined,
          policies: fixtureResult.policies
        };
      }
    );

    expect({
      execution_plan: actual.executionPlan.map((entry) => ({
        template_source_path: entry.templateSourcePath,
        logical_destination_path: entry.logicalDestinationPath,
        destination_path: entry.destinationPath ?? null,
        classification: {
          destination_path: entry.classification.destinationPath,
          file_type: entry.classification.fileType,
          family: entry.classification.family,
          dialect: entry.classification.dialect
        },
        strategy: entry.strategy,
        action: entry.action,
        destination_exists: entry.destinationExists,
        write_action: entry.writeAction,
        token_keys: entry.tokenKeys,
        unresolved_token_keys: entry.unresolvedTokenKeys,
        token_resolution_required: entry.tokenResolutionRequired,
        blocked: entry.blocked,
        block_reason: entry.blockReason ?? null,
        template_content: entry.templateContent,
        prepared_template_content: entry.preparedTemplateContent ?? null,
        preparation_action: entry.preparationAction,
        execution_action: entry.executionAction,
        ready: entry.ready,
        destination_content: entry.destinationContent ?? null
      })),
      apply_result: {
        result_files: actual.applyResult.resultFiles,
        created_paths: actual.applyResult.createdPaths,
        updated_paths: actual.applyResult.updatedPaths,
        kept_paths: actual.applyResult.keptPaths,
        blocked_paths: actual.applyResult.blockedPaths,
        omitted_paths: actual.applyResult.omittedPaths,
        diagnostics: actual.applyResult.diagnostics
      }
    }).toEqual({
      execution_plan: runFixture.expected.execution_plan,
      apply_result: {
        ...runFixture.expected.apply_result,
        diagnostics: runFixture.expected.apply_result.diagnostics.map((diagnostic) =>
          normalizeDiagnostic(diagnostic)
        )
      }
    });
  });

  it('conforms to the mini template tree run report fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const planFixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_plan'
    ) ?? []) as string[];
    const runFixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_run'
    ) ?? []) as string[];
    const reportFixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_run_report'
    ) ?? []) as string[];
    const planFixture = readFixture<MiniTemplateTreePlanFixture>(...planFixturePath);
    const runFixture = readFixture<MiniTemplateTreeRunFixture>(...runFixturePath);
    const reportFixture = readFixture<MiniTemplateTreeRunReportFixture>(...reportFixturePath);
    const fixtureDir = path.resolve(
      process.cwd(),
      '..',
      'fixtures',
      ...planFixturePath.slice(0, -1)
    );
    const templateContents = readRelativeFileTree(path.join(fixtureDir, 'template'));
    const destinationContents = readRelativeFileTree(path.join(fixtureDir, 'destination'));
    const templateSourcePaths = Object.keys(templateContents).sort();

    const runResult: TemplateTreeRunResult = runTemplateTreeExecution(
      templateSourcePaths,
      templateContents,
      destinationContents,
      { projectName: planFixture.context.project_name },
      planFixture.default_strategy,
      planFixture.overrides,
      planFixture.replacements,
      (entry) => {
        const fixtureResult = runFixture.merge_results[entry.destinationPath ?? ''];
        return {
          ok: fixtureResult.ok,
          diagnostics: fixtureResult.diagnostics.map((diagnostic) =>
            normalizeDiagnostic(diagnostic)
          ),
          output: fixtureResult.output ?? undefined,
          policies: fixtureResult.policies
        };
      }
    );

    const actual: TemplateTreeRunReport = reportTemplateTreeRun(runResult);
    expect({
      entries: actual.entries.map((entry) => ({
        template_source_path: entry.templateSourcePath,
        logical_destination_path: entry.logicalDestinationPath,
        destination_path: entry.destinationPath ?? null,
        execution_action: entry.executionAction,
        status: entry.status
      })),
      summary: actual.summary
    }).toEqual(reportFixture.expected);
  });

  it('conforms to the mini template tree family merge callback fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const fixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_family_merge_callback'
    ) ?? []) as string[];
    const fixture = readFixture<MiniTemplateTreeFamilyMergeCallbackFixture>(...fixturePath);
    const fixtureDir = path.resolve(process.cwd(), '..', 'fixtures', ...fixturePath.slice(0, -1));
    const templateContents = readRelativeFileTree(path.join(fixtureDir, 'template'));
    const destinationContents = readRelativeFileTree(path.join(fixtureDir, 'destination'));
    const templateSourcePaths = Object.keys(templateContents).sort();

    const actual = runTemplateTreeExecution(
      templateSourcePaths,
      templateContents,
      destinationContents,
      { projectName: fixture.context.project_name },
      fixture.default_strategy,
      fixture.overrides,
      fixture.replacements,
      (entry) => {
        if (entry.classification.family === 'markdown') {
          return mergeMarkdown(
            entry.preparedTemplateContent ?? '',
            entry.destinationContent ?? '',
            'markdown'
          );
        }

        return {
          ok: false,
          diagnostics: [
            normalizeDiagnostic({
              severity: 'error',
              category: 'configuration_error',
              message: `missing family merge adapter for ${entry.classification.family}`
            })
          ],
          policies: []
        };
      }
    );

    expect({
      execution_plan: actual.executionPlan.map((entry) => ({
        template_source_path: entry.templateSourcePath,
        logical_destination_path: entry.logicalDestinationPath,
        destination_path: entry.destinationPath ?? null,
        classification: {
          destination_path: entry.classification.destinationPath,
          file_type: entry.classification.fileType,
          family: entry.classification.family,
          dialect: entry.classification.dialect
        },
        strategy: entry.strategy,
        action: entry.action,
        destination_exists: entry.destinationExists,
        write_action: entry.writeAction,
        token_keys: entry.tokenKeys,
        unresolved_token_keys: entry.unresolvedTokenKeys,
        token_resolution_required: entry.tokenResolutionRequired,
        blocked: entry.blocked,
        block_reason: entry.blockReason ?? null,
        template_content: entry.templateContent,
        prepared_template_content: entry.preparedTemplateContent ?? null,
        preparation_action: entry.preparationAction,
        execution_action: entry.executionAction,
        ready: entry.ready,
        destination_content: entry.destinationContent ?? null
      })),
      apply_result: {
        result_files: actual.applyResult.resultFiles,
        created_paths: actual.applyResult.createdPaths,
        updated_paths: actual.applyResult.updatedPaths,
        kept_paths: actual.applyResult.keptPaths,
        blocked_paths: actual.applyResult.blockedPaths,
        omitted_paths: actual.applyResult.omittedPaths,
        diagnostics: actual.applyResult.diagnostics
      }
    }).toEqual({
      execution_plan: fixture.expected.execution_plan,
      apply_result: {
        ...fixture.expected.apply_result,
        diagnostics: fixture.expected.apply_result.diagnostics.map((diagnostic) =>
          normalizeDiagnostic(diagnostic)
        )
      }
    });
  });

  it('conforms to the mini template tree multi-family merge callback fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const fixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_multi_family_merge_callback'
    ) ?? []) as string[];
    const fixture = readFixture<MiniTemplateTreeMultiFamilyMergeCallbackFixture>(...fixturePath);
    const fixtureDir = path.resolve(process.cwd(), '..', 'fixtures', ...fixturePath.slice(0, -1));
    const templateContents = readRelativeFileTree(path.join(fixtureDir, 'template'));
    const destinationContents = readRelativeFileTree(path.join(fixtureDir, 'destination'));
    const templateSourcePaths = Object.keys(templateContents).sort();

    const actual = runTemplateTreeExecution(
      templateSourcePaths,
      templateContents,
      destinationContents,
      { projectName: fixture.context.project_name },
      fixture.default_strategy,
      fixture.overrides,
      fixture.replacements,
      (entry) => {
        switch (entry.classification.family) {
          case 'markdown':
            return mergeMarkdown(
              entry.preparedTemplateContent ?? '',
              entry.destinationContent ?? '',
              'markdown'
            );
          case 'toml':
            return mergeToml(
              entry.preparedTemplateContent ?? '',
              entry.destinationContent ?? '',
              'toml'
            );
          case 'ruby':
            return mergeRuby(
              entry.preparedTemplateContent ?? '',
              entry.destinationContent ?? '',
              'ruby'
            );
          default:
            return {
              ok: false,
              diagnostics: [
                normalizeDiagnostic({
                  severity: 'error',
                  category: 'configuration_error',
                  message: `missing family merge adapter for ${entry.classification.family}`
                })
              ],
              policies: []
            };
        }
      }
    );

    expect({
      execution_plan: actual.executionPlan.map((entry) => ({
        template_source_path: entry.templateSourcePath,
        logical_destination_path: entry.logicalDestinationPath,
        destination_path: entry.destinationPath ?? null,
        classification: {
          destination_path: entry.classification.destinationPath,
          file_type: entry.classification.fileType,
          family: entry.classification.family,
          dialect: entry.classification.dialect
        },
        strategy: entry.strategy,
        action: entry.action,
        destination_exists: entry.destinationExists,
        write_action: entry.writeAction,
        token_keys: entry.tokenKeys,
        unresolved_token_keys: entry.unresolvedTokenKeys,
        token_resolution_required: entry.tokenResolutionRequired,
        blocked: entry.blocked,
        block_reason: entry.blockReason ?? null,
        template_content: entry.templateContent,
        prepared_template_content: entry.preparedTemplateContent ?? null,
        preparation_action: entry.preparationAction,
        execution_action: entry.executionAction,
        ready: entry.ready,
        destination_content: entry.destinationContent ?? null
      })),
      apply_result: {
        result_files: actual.applyResult.resultFiles,
        created_paths: actual.applyResult.createdPaths,
        updated_paths: actual.applyResult.updatedPaths,
        kept_paths: actual.applyResult.keptPaths,
        blocked_paths: actual.applyResult.blockedPaths,
        omitted_paths: actual.applyResult.omittedPaths,
        diagnostics: actual.applyResult.diagnostics
      }
    }).toEqual({
      execution_plan: fixture.expected.execution_plan,
      apply_result: {
        ...fixture.expected.apply_result,
        diagnostics: fixture.expected.apply_result.diagnostics.map((diagnostic) =>
          normalizeDiagnostic(diagnostic)
        )
      }
    });
  });

  it('conforms to the mini template tree multi-family run report fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const fixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_multi_family_merge_callback'
    ) ?? []) as string[];
    const reportFixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_multi_family_run_report'
    ) ?? []) as string[];
    const fixture = readFixture<MiniTemplateTreeMultiFamilyMergeCallbackFixture>(...fixturePath);
    const reportFixture = readFixture<MiniTemplateTreeMultiFamilyRunReportFixture>(
      ...reportFixturePath
    );
    const fixtureDir = path.resolve(process.cwd(), '..', 'fixtures', ...fixturePath.slice(0, -1));
    const templateContents = readRelativeFileTree(path.join(fixtureDir, 'template'));
    const destinationContents = readRelativeFileTree(path.join(fixtureDir, 'destination'));
    const templateSourcePaths = Object.keys(templateContents).sort();

    const runResult = runTemplateTreeExecution(
      templateSourcePaths,
      templateContents,
      destinationContents,
      { projectName: fixture.context.project_name },
      fixture.default_strategy,
      fixture.overrides,
      fixture.replacements,
      multiFamilyMergeCallback
    );

    const actual = reportTemplateTreeRun(runResult);
    expect({
      entries: actual.entries.map((entry) => ({
        template_source_path: entry.templateSourcePath,
        logical_destination_path: entry.logicalDestinationPath,
        destination_path: entry.destinationPath ?? null,
        execution_action: entry.executionAction,
        status: entry.status
      })),
      summary: actual.summary
    }).toEqual(reportFixture.expected);
  });

  it('conforms to the mini template tree directory run report fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const fixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_directory_run_report'
    ) ?? []) as string[];
    const fixture = readFixture<MiniTemplateTreeRunReportFixture>(...fixturePath);
    const fixtureDir = path.resolve(process.cwd(), '..', 'fixtures', ...fixturePath.slice(0, -1));

    const runResult = runTemplateTreeExecutionFromDirectories(
      path.join(fixtureDir, 'template'),
      path.join(fixtureDir, 'destination'),
      { projectName: fixture.context.project_name },
      fixture.default_strategy,
      fixture.overrides,
      fixture.replacements,
      multiFamilyMergeCallback
    );

    const actual = reportTemplateTreeRun(runResult);
    expect({
      entries: actual.entries.map((entry) => ({
        template_source_path: entry.templateSourcePath,
        logical_destination_path: entry.logicalDestinationPath,
        destination_path: entry.destinationPath ?? null,
        execution_action: entry.executionAction,
        status: entry.status
      })),
      summary: actual.summary
    }).toEqual(fixture.expected);
  });

  it('conforms to the mini template tree directory apply convergence fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const fixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_directory_apply_convergence'
    ) ?? []) as string[];
    const fixture = readFixture<MiniTemplateTreeDirectoryApplyConvergenceFixture>(...fixturePath);
    const fixtureDir = path.resolve(process.cwd(), '..', 'fixtures', ...fixturePath.slice(0, -1));
    const tempRoot = repoTempDir();
    const destinationRoot = path.join(tempRoot, 'destination');

    try {
      writeRelativeFileTreeFromLibrary(
        destinationRoot,
        readRelativeFileTree(path.join(fixtureDir, 'destination'))
      );

      const firstRun = applyTemplateTreeExecutionToDirectory(
        path.join(fixtureDir, 'template'),
        destinationRoot,
        { projectName: fixture.context.project_name },
        fixture.default_strategy,
        fixture.overrides,
        fixture.replacements,
        multiFamilyMergeCallback
      );
      const firstActual = reportTemplateTreeRun(firstRun);
      expect({
        entries: firstActual.entries.map((entry) => ({
          template_source_path: entry.templateSourcePath,
          logical_destination_path: entry.logicalDestinationPath,
          destination_path: entry.destinationPath ?? null,
          execution_action: entry.executionAction,
          status: entry.status
        })),
        summary: firstActual.summary
      }).toEqual(fixture.expected_first_report);

      expect(readRelativeFileTreeFromLibrary(destinationRoot)).toEqual(
        fixture.expected_destination_files
      );

      const secondRun = applyTemplateTreeExecutionToDirectory(
        path.join(fixtureDir, 'template'),
        destinationRoot,
        { projectName: fixture.context.project_name },
        fixture.default_strategy,
        fixture.overrides,
        fixture.replacements,
        multiFamilyMergeCallback
      );
      const secondActual = reportTemplateTreeRun(secondRun);
      expect({
        entries: secondActual.entries.map((entry) => ({
          template_source_path: entry.templateSourcePath,
          logical_destination_path: entry.logicalDestinationPath,
          destination_path: entry.destinationPath ?? null,
          execution_action: entry.executionAction,
          status: entry.status
        })),
        summary: secondActual.summary
      }).toEqual(fixture.expected_second_report);
    } finally {
      rmSync(tempRoot, { recursive: true, force: true });
    }
  });

  it('conforms to the mini template tree directory apply report fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const fixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_directory_apply_report'
    ) ?? []) as string[];
    const fixture = readFixture<MiniTemplateTreeDirectoryApplyReportFixture>(...fixturePath);
    const fixtureDir = path.resolve(process.cwd(), '..', 'fixtures', ...fixturePath.slice(0, -1));
    const tempRoot = repoTempDir();
    const destinationRoot = path.join(tempRoot, 'destination');

    try {
      writeRelativeFileTreeFromLibrary(
        destinationRoot,
        readRelativeFileTree(path.join(fixtureDir, 'destination'))
      );

      const firstRun = applyTemplateTreeExecutionToDirectory(
        path.join(fixtureDir, 'template'),
        destinationRoot,
        { projectName: fixture.context.project_name },
        fixture.default_strategy,
        fixture.overrides,
        fixture.replacements,
        multiFamilyMergeCallback
      );
      const firstActual = reportTemplateDirectoryApply(firstRun);
      expect({
        entries: firstActual.entries.map((entry) => ({
          template_source_path: entry.templateSourcePath,
          logical_destination_path: entry.logicalDestinationPath,
          destination_path: entry.destinationPath ?? null,
          execution_action: entry.executionAction,
          status: entry.status,
          written: entry.written
        })),
        summary: firstActual.summary
      }).toEqual(fixture.expected_first_report);

      const secondRun = applyTemplateTreeExecutionToDirectory(
        path.join(fixtureDir, 'template'),
        destinationRoot,
        { projectName: fixture.context.project_name },
        fixture.default_strategy,
        fixture.overrides,
        fixture.replacements,
        multiFamilyMergeCallback
      );
      const secondActual = reportTemplateDirectoryApply(secondRun);
      expect({
        entries: secondActual.entries.map((entry) => ({
          template_source_path: entry.templateSourcePath,
          logical_destination_path: entry.logicalDestinationPath,
          destination_path: entry.destinationPath ?? null,
          execution_action: entry.executionAction,
          status: entry.status,
          written: entry.written
        })),
        summary: secondActual.summary
      }).toEqual(fixture.expected_second_report);
    } finally {
      rmSync(tempRoot, { recursive: true, force: true });
    }
  });

  it('conforms to the mini template tree directory plan report fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const fixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_directory_plan_report'
    ) ?? []) as string[];
    const fixture = readFixture<MiniTemplateTreeDirectoryPlanReportFixture>(...fixturePath);
    const fixtureDir = path.resolve(process.cwd(), '..', 'fixtures', ...fixturePath.slice(0, -1));

    const executionPlan = planTemplateTreeExecutionFromDirectories(
      path.join(fixtureDir, 'template'),
      path.join(fixtureDir, 'destination'),
      { projectName: fixture.context.project_name },
      fixture.default_strategy,
      fixture.overrides,
      fixture.replacements
    );
    const actual = reportTemplateDirectoryPlan(executionPlan);
    expect({
      entries: actual.entries.map((entry) => ({
        template_source_path: entry.templateSourcePath,
        logical_destination_path: entry.logicalDestinationPath,
        destination_path: entry.destinationPath ?? null,
        execution_action: entry.executionAction,
        write_action: entry.writeAction,
        status: entry.status,
        previewable: entry.previewable
      })),
      summary: actual.summary
    }).toEqual(fixture.expected);
  });

  it('conforms to the mini template tree directory runner report fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const fixturePath = (conformanceFixturePath(
      manifest,
      'diagnostics',
      'mini_template_tree_directory_runner_report'
    ) ?? []) as string[];
    const fixture = readFixture<MiniTemplateTreeDirectoryRunnerReportFixture>(...fixturePath);
    const fixtureDir = path.resolve(process.cwd(), '..', 'fixtures', ...fixturePath.slice(0, -1));

    const dryRunPlan = planTemplateTreeExecutionFromDirectories(
      path.join(fixtureDir, 'dry-run', 'template'),
      path.join(fixtureDir, 'dry-run', 'destination'),
      { projectName: fixture.dry_run.context.project_name },
      fixture.dry_run.default_strategy,
      fixture.dry_run.overrides,
      fixture.dry_run.replacements
    );
    const dryRunActual = reportTemplateDirectoryRunner(dryRunPlan);
    expect({
      plan_report: {
        entries: dryRunActual.planReport.entries.map((entry) => ({
          template_source_path: entry.templateSourcePath,
          logical_destination_path: entry.logicalDestinationPath,
          destination_path: entry.destinationPath ?? null,
          execution_action: entry.executionAction,
          write_action: entry.writeAction,
          status: entry.status,
          previewable: entry.previewable
        })),
        summary: dryRunActual.planReport.summary
      },
      preview: {
        result_files: dryRunActual.preview?.resultFiles ?? {},
        created_paths: [...(dryRunActual.preview?.createdPaths ?? [])],
        updated_paths: [...(dryRunActual.preview?.updatedPaths ?? [])],
        kept_paths: [...(dryRunActual.preview?.keptPaths ?? [])],
        blocked_paths: [...(dryRunActual.preview?.blockedPaths ?? [])],
        omitted_paths: [...(dryRunActual.preview?.omittedPaths ?? [])]
      },
      run_report: null,
      apply_report: null
    }).toEqual(fixture.dry_run.expected);

    const tempRoot = repoTempDir();
    const destinationRoot = path.join(tempRoot, 'destination');
    try {
      writeRelativeFileTreeFromLibrary(
        destinationRoot,
        readRelativeFileTree(path.join(fixtureDir, 'apply-run', 'destination'))
      );
      const applyPlan = planTemplateTreeExecutionFromDirectories(
        path.join(fixtureDir, 'apply-run', 'template'),
        destinationRoot,
        { projectName: fixture.apply_run.context.project_name },
        fixture.apply_run.default_strategy,
        fixture.apply_run.overrides,
        fixture.apply_run.replacements
      );
      const applyRun = applyTemplateTreeExecutionToDirectory(
        path.join(fixtureDir, 'apply-run', 'template'),
        destinationRoot,
        { projectName: fixture.apply_run.context.project_name },
        fixture.apply_run.default_strategy,
        fixture.apply_run.overrides,
        fixture.apply_run.replacements,
        multiFamilyMergeCallback
      );
      const applyActual = reportTemplateDirectoryRunner(applyPlan, applyRun);
      expect({
        plan_report: {
          entries: applyActual.planReport.entries.map((entry) => ({
            template_source_path: entry.templateSourcePath,
            logical_destination_path: entry.logicalDestinationPath,
            destination_path: entry.destinationPath ?? null,
            execution_action: entry.executionAction,
            write_action: entry.writeAction,
            status: entry.status,
            previewable: entry.previewable
          })),
          summary: applyActual.planReport.summary
        },
        preview: {
          result_files: applyActual.preview?.resultFiles ?? {},
          created_paths: [...(applyActual.preview?.createdPaths ?? [])],
          updated_paths: [...(applyActual.preview?.updatedPaths ?? [])],
          kept_paths: [...(applyActual.preview?.keptPaths ?? [])],
          blocked_paths: [...(applyActual.preview?.blockedPaths ?? [])],
          omitted_paths: [...(applyActual.preview?.omittedPaths ?? [])]
        },
        run_report: {
          entries:
            applyActual.runReport?.entries.map((entry) => ({
              template_source_path: entry.templateSourcePath,
              logical_destination_path: entry.logicalDestinationPath,
              destination_path: entry.destinationPath ?? null,
              execution_action: entry.executionAction,
              status: entry.status
            })) ?? [],
          summary: applyActual.runReport?.summary
        },
        apply_report: {
          entries:
            applyActual.applyReport?.entries.map((entry) => ({
              template_source_path: entry.templateSourcePath,
              logical_destination_path: entry.logicalDestinationPath,
              destination_path: entry.destinationPath ?? null,
              execution_action: entry.executionAction,
              status: entry.status,
              written: entry.written
            })) ?? [],
          summary: applyActual.applyReport?.summary
        }
      }).toEqual(fixture.apply_run.expected);
    } finally {
      rmSync(tempRoot, { recursive: true, force: true });
    }
  });

  it('conforms to the template entry plan state fixture', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const fixture = readFixture<TemplateEntryPlanStateFixture>(
      ...((conformanceFixturePath(manifest, 'diagnostics', 'template_entry_plan_state') ??
        []) as string[])
    );

    const actual = enrichTemplatePlanEntries(
      fixture.planned_entries.map((entry) => ({
        templateSourcePath: entry.template_source_path,
        logicalDestinationPath: entry.logical_destination_path,
        destinationPath: entry.destination_path ?? undefined,
        classification: {
          destinationPath: entry.classification.destination_path,
          fileType: entry.classification.file_type,
          family: entry.classification.family,
          dialect: entry.classification.dialect
        },
        strategy: entry.strategy,
        action: entry.action
      })),
      fixture.existing_destination_paths
    );

    expect(
      actual.map((entry) => ({
        template_source_path: entry.templateSourcePath,
        logical_destination_path: entry.logicalDestinationPath,
        destination_path: entry.destinationPath ?? null,
        classification: {
          destination_path: entry.classification.destinationPath,
          file_type: entry.classification.fileType,
          family: entry.classification.family,
          dialect: entry.classification.dialect
        },
        strategy: entry.strategy,
        action: entry.action,
        destination_exists: entry.destinationExists,
        write_action: entry.writeAction
      }))
    ).toEqual(fixture.expected_entries);
  });

  it('conforms to the slice-28 conformance runner shape fixture', () => {
    const fixture = readFixture<ConformanceRunnerFixture>(
      ...diagnosticsFixturePath('runner_shape')
    );

    const caseRef: ConformanceCaseRef = {
      family: 'json',
      role: 'tree_sitter_adapter',
      case: 'valid_strict_json'
    };
    const result: ConformanceCaseResult = {
      ref: caseRef,
      outcome: 'passed',
      messages: []
    };

    expect(caseRef).toEqual(fixture.case_ref);
    expect(result).toEqual(fixture.result);
  });

  it('conforms to the slice-30 normalized manifest contract', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );

    expect(conformanceFamilyFeatureProfilePath(manifest, 'json')).toEqual([
      'diagnostics',
      'slice-21-family-feature-profile',
      'json-feature-profile.json'
    ]);
    expect(conformanceFixturePath(manifest, 'text', 'analysis')).toEqual([
      'text',
      'slice-03-analysis',
      'whitespace-and-blocks.json'
    ]);
    expect(conformanceFixturePath(manifest, 'diagnostics', 'runner_shape')).toEqual([
      'diagnostics',
      'slice-28-conformance-runner',
      'runner-shape.json'
    ]);
  });

  it('conforms to the slice-32 conformance suite summary fixture', () => {
    const fixture = readFixture<ConformanceSummaryFixture>(
      ...diagnosticsFixturePath('runner_summary')
    );

    expect(summarizeConformanceResults(fixture.results)).toEqual(fixture.summary);
  });

  it('conforms to the slice-33 capability-aware selection fixture', () => {
    const fixture = readFixture<ConformanceSelectionFixture>(
      ...diagnosticsFixturePath('capability_selection')
    );

    for (const testCase of fixture.cases) {
      const selection = selectConformanceCase(
        testCase.ref,
        testCase.requirements,
        {
          family: testCase.family_profile.family,
          supportedDialects: testCase.family_profile.supported_dialects,
          supportedPolicies: testCase.family_profile.supported_policies
        },
        {
          backend: testCase.feature_profile.backend,
          supportsDialects: testCase.feature_profile.supports_dialects,
          supportedPolicies: testCase.feature_profile.supported_policies
        }
      );

      expect(selection.ref).toEqual(testCase.ref);
      expect({
        status: selection.status,
        messages: selection.messages
      }).toEqual(testCase.expected);
    }
  });

  it('conforms to the slice-119 backend-aware selection fixture', () => {
    const fixture = readFixture<ConformanceSelectionFixture>(
      ...diagnosticsFixturePath('backend_selection')
    );

    for (const testCase of fixture.cases) {
      const selection = selectConformanceCase(
        testCase.ref,
        testCase.requirements,
        {
          family: testCase.family_profile.family,
          supportedDialects: testCase.family_profile.supported_dialects,
          supportedPolicies: testCase.family_profile.supported_policies
        },
        {
          backend: testCase.feature_profile.backend,
          supportsDialects: testCase.feature_profile.supports_dialects,
          supportedPolicies: testCase.feature_profile.supported_policies
        }
      );

      expect(selection.ref).toEqual(testCase.ref);
      expect({
        status: selection.status,
        messages: selection.messages
      }).toEqual(testCase.expected);
    }
  });

  it('conforms to the slice-34 conformance case runner fixture', () => {
    const fixture = readFixture<ConformanceCaseRunnerFixture>(
      ...diagnosticsFixturePath('case_runner')
    );

    for (const testCase of fixture.cases) {
      const run: ConformanceCaseRun = {
        ref: testCase.run.ref,
        requirements: testCase.run.requirements,
        familyProfile: {
          family: testCase.run.family_profile.family,
          supportedDialects: testCase.run.family_profile.supported_dialects,
          supportedPolicies: testCase.run.family_profile.supported_policies
        },
        ...(testCase.run.feature_profile
          ? {
              featureProfile: {
                backend: testCase.run.feature_profile.backend,
                supportsDialects: testCase.run.feature_profile.supports_dialects,
                supportedPolicies: testCase.run.feature_profile.supported_policies
              }
            }
          : {})
      };

      expect(runConformanceCase(run, () => testCase.execution)).toEqual(testCase.expected);
    }
  });

  it('conforms to the slice-35 conformance suite runner fixture', () => {
    const fixture = readFixture<ConformanceSuiteRunnerFixture>(
      ...diagnosticsFixturePath('suite_runner')
    );

    const runs: ConformanceCaseRun[] = fixture.cases.map((testCase) => ({
      ref: testCase.ref,
      requirements: testCase.requirements,
      familyProfile: {
        family: testCase.family_profile.family,
        supportedDialects: testCase.family_profile.supported_dialects,
        supportedPolicies: testCase.family_profile.supported_policies
      },
      ...(testCase.feature_profile
        ? {
            featureProfile: {
              backend: testCase.feature_profile.backend,
              supportsDialects: testCase.feature_profile.supports_dialects,
              supportedPolicies: testCase.feature_profile.supported_policies
            }
          }
        : {})
    }));

    expect(
      runConformanceSuite(runs, (run) => {
        const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
        return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
      })
    ).toEqual(fixture.expected_results);
  });

  it('conforms to the slice-36 conformance suite report fixture', () => {
    const fixture = readFixture<{
      results: ConformanceCaseResult[];
      report: ConformanceSuiteReport;
    }>(...diagnosticsFixturePath('suite_report'));

    expect(reportConformanceSuite(fixture.results)).toEqual(fixture.report);
  });

  it('conforms to the slice-39 conformance suite-plan fixture', () => {
    const fixture = readFixture<ConformanceSuitePlanFixture>(
      ...diagnosticsFixturePath('suite_plan')
    );
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );

    const plan = planConformanceSuite(
      manifest,
      fixture.family,
      fixture.roles,
      {
        family: fixture.family_profile.family,
        supportedDialects: fixture.family_profile.supported_dialects,
        supportedPolicies: fixture.family_profile.supported_policies
      },
      fixture.feature_profile
        ? {
            backend: fixture.feature_profile.backend,
            supportsDialects: fixture.feature_profile.supports_dialects,
            supportedPolicies: fixture.feature_profile.supported_policies
          }
        : undefined
    );

    const expected: ConformanceSuitePlan = {
      family: fixture.expected.family,
      entries: fixture.expected.entries.map((entry) => ({
        ref: entry.ref,
        path: entry.path,
        run: {
          ref: entry.run.ref,
          requirements: entry.run.requirements,
          familyProfile: {
            family: entry.run.family_profile.family,
            supportedDialects: entry.run.family_profile.supported_dialects,
            supportedPolicies: entry.run.family_profile.supported_policies
          },
          featureProfile: entry.run.feature_profile
            ? {
                backend: entry.run.feature_profile.backend,
                supportsDialects: entry.run.feature_profile.supports_dialects,
                supportedPolicies: entry.run.feature_profile.supported_policies
              }
            : undefined
        }
      })),
      missingRoles: fixture.expected.missing_roles
    };

    expect(plan).toEqual(expected);
  });

  it('conforms to the slice-40 planned conformance suite-runner fixture', () => {
    const fixture = readFixture<PlannedConformanceSuiteRunnerFixture>(
      ...diagnosticsFixturePath('planned_suite_runner')
    );

    const plan: ConformanceSuitePlan = {
      family: fixture.plan.family,
      entries: fixture.plan.entries.map((entry) => ({
        ref: entry.ref,
        path: entry.path,
        run: {
          ref: entry.run.ref,
          requirements: entry.run.requirements,
          familyProfile: {
            family: entry.run.family_profile.family,
            supportedDialects: entry.run.family_profile.supported_dialects,
            supportedPolicies: entry.run.family_profile.supported_policies
          },
          featureProfile: entry.run.feature_profile
            ? {
                backend: entry.run.feature_profile.backend,
                supportsDialects: entry.run.feature_profile.supports_dialects,
                supportedPolicies: entry.run.feature_profile.supported_policies
              }
            : undefined
        }
      })),
      missingRoles: fixture.plan.missing_roles
    };

    expect(
      runPlannedConformanceSuite(plan, (run) => {
        const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
        return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
      })
    ).toEqual(fixture.expected_results);
  });

  it('conforms to the slice-41 planned conformance suite-report fixture', () => {
    const fixture = readFixture<PlannedConformanceSuiteReportFixture>(
      ...diagnosticsFixturePath('planned_suite_report')
    );

    const plan: ConformanceSuitePlan = {
      family: fixture.plan.family,
      entries: fixture.plan.entries.map((entry) => ({
        ref: entry.ref,
        path: entry.path,
        run: {
          ref: entry.run.ref,
          requirements: entry.run.requirements,
          familyProfile: {
            family: entry.run.family_profile.family,
            supportedDialects: entry.run.family_profile.supported_dialects,
            supportedPolicies: entry.run.family_profile.supported_policies
          },
          featureProfile: entry.run.feature_profile
            ? {
                backend: entry.run.feature_profile.backend,
                supportsDialects: entry.run.feature_profile.supports_dialects,
                supportedPolicies: entry.run.feature_profile.supported_policies
              }
            : undefined
        }
      })),
      missingRoles: fixture.plan.missing_roles
    };

    expect(
      reportPlannedConformanceSuite(plan, (run) => {
        const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
        return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
      })
    ).toEqual(fixture.expected_report);
  });

  it('conforms to the slice-42 manifest case-requirements fixture', () => {
    const fixture = readFixture<ManifestRequirementsFixture>(
      ...diagnosticsFixturePath('manifest_requirements')
    );
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );

    const plan = planConformanceSuite(manifest, fixture.family, fixture.roles, {
      family: fixture.family_profile.family,
      supportedDialects: fixture.family_profile.supported_dialects,
      supportedPolicies: fixture.family_profile.supported_policies
    });

    expect(
      Object.fromEntries(plan.entries.map((entry) => [entry.ref.role, entry.run.requirements]))
    ).toEqual(fixture.expected_requirements);
  });

  it('conforms to the slice-120 manifest backend-requirements fixture', () => {
    const fixture = readFixture<ManifestBackendRequirementsFixture>(
      ...diagnosticsFixturePath('manifest_backend_requirements')
    );
    const expected: ConformanceSuitePlan = {
      family: fixture.expected.family,
      entries: fixture.expected.entries.map((entry) => ({
        ref: entry.ref,
        path: entry.path,
        run: {
          ref: entry.run.ref,
          requirements: entry.run.requirements,
          familyProfile: {
            family: entry.run.family_profile.family,
            supportedDialects: entry.run.family_profile.supported_dialects,
            supportedPolicies: entry.run.family_profile.supported_policies
          },
          featureProfile: entry.run.feature_profile
            ? {
                backend: entry.run.feature_profile.backend,
                supportsDialects: entry.run.feature_profile.supports_dialects,
                supportedPolicies: entry.run.feature_profile.supported_policies
              }
            : undefined
        }
      })),
      missingRoles: fixture.expected.missing_roles
    };

    expect(
      planConformanceSuite(
        fixture.manifest,
        fixture.family,
        fixture.roles,
        {
          family: fixture.family_profile.family,
          supportedDialects: fixture.family_profile.supported_dialects,
          supportedPolicies: fixture.family_profile.supported_policies
        },
        {
          backend: fixture.feature_profile.backend,
          supportsDialects: fixture.feature_profile.supports_dialects,
          supportedPolicies: fixture.feature_profile.supported_policies
        }
      )
    ).toEqual(expected);
  });

  it('conforms to the slice-121 manifest backend-report fixture', () => {
    const fixture = readFixture<ManifestBackendReportFixture>(
      ...diagnosticsFixturePath('manifest_backend_report')
    );

    expect(
      reportPlannedConformanceSuite(
        planConformanceSuite(
          fixture.manifest,
          fixture.family,
          fixture.roles,
          {
            family: fixture.family_profile.family,
            supportedDialects: fixture.family_profile.supported_dialects,
            supportedPolicies: fixture.family_profile.supported_policies
          },
          {
            backend: fixture.feature_profile.backend,
            supportsDialects: fixture.feature_profile.supports_dialects,
            supportedPolicies: fixture.feature_profile.supported_policies
          }
        ),
        () => ({ outcome: 'failed', messages: ['unexpected execution'] })
      )
    ).toEqual(fixture.expected_report);
  });

  it('conforms to the slice-43 conformance suite-definitions fixture', () => {
    const fixture = readFixture<SuiteDefinitionsFixture>(
      ...diagnosticsFixturePath('suite_definitions')
    );
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );

    expect(conformanceSuiteDefinition(manifest, fixture.suite_selector)).toEqual(fixture.expected);
    expect(
      planNamedConformanceSuite(manifest, fixture.suite_selector, {
        family: 'json',
        supportedDialects: ['json', 'jsonc'],
        supportedPolicies: [
          { surface: 'array', name: 'destination_preferred_array' },
          { surface: 'fallback', name: 'trailing_comma_destination_fallback' }
        ]
      })
    ).toEqual(
      planConformanceSuite(manifest, fixture.expected.subject.grammar, fixture.expected.roles, {
        family: 'json',
        supportedDialects: ['json', 'jsonc'],
        supportedPolicies: [
          { surface: 'array', name: 'destination_preferred_array' },
          { surface: 'fallback', name: 'trailing_comma_destination_fallback' }
        ]
      })
    );
  });

  it('conforms to the slice-125 source-family suite-definitions fixture', () => {
    const fixture = readFixture<{
      manifest: ConformanceManifest;
      suite_selectors: ConformanceSuiteSelector[];
      suite_definitions: ConformanceSuiteDefinition[];
    }>('diagnostics', 'slice-125-source-family-suite-definitions', 'source-suite-definitions.json');

    expect(conformanceSuiteSelectors(fixture.manifest)).toEqual(fixture.suite_selectors);
    expect(
      fixture.suite_selectors.map((selector) =>
        conformanceSuiteDefinition(fixture.manifest, selector)
      )
    ).toEqual(fixture.suite_definitions);
  });

  it('conforms to the slice-44 named conformance suite-report fixture', () => {
    const fixture = readFixture<NamedSuiteReportFixture>(
      ...diagnosticsFixturePath('named_suite_report')
    );
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );

    expect(
      reportNamedConformanceSuite(
        manifest,
        fixture.suite_selector,
        {
          family: fixture.family_profile.family,
          supportedDialects: fixture.family_profile.supported_dialects,
          supportedPolicies: fixture.family_profile.supported_policies
        },
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        },
        {
          backend: 'kreuzberg-language-pack',
          supportsDialects: false,
          supportedPolicies: [{ surface: 'array', name: 'destination_preferred_array' }]
        }
      )
    ).toEqual(fixture.expected_report);
  });

  it('conforms to the slice-45 named conformance suite-runner fixture', () => {
    const fixture = readFixture<NamedSuiteRunnerFixture>(
      ...diagnosticsFixturePath('named_suite_runner')
    );
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );

    expect(
      runNamedConformanceSuite(
        manifest,
        fixture.suite_selector,
        {
          family: fixture.family_profile.family,
          supportedDialects: fixture.family_profile.supported_dialects,
          supportedPolicies: fixture.family_profile.supported_policies
        },
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        },
        {
          backend: 'kreuzberg-language-pack',
          supportsDialects: false,
          supportedPolicies: [{ surface: 'array', name: 'destination_preferred_array' }]
        }
      )
    ).toEqual(fixture.expected_results);
  });

  it('conforms to the slice-46 conformance suite-names fixture', () => {
    const fixture = readFixture<SuiteNamesFixture>(...diagnosticsFixturePath('suite_names'));
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );

    expect(conformanceSuiteSelectors(manifest)).toEqual(fixture.suite_selectors);
  });

  it('conforms to the slice-47 named conformance suite-entry fixture', () => {
    const fixture = readFixture<NamedSuiteEntryFixture>(
      ...diagnosticsFixturePath('named_suite_entry')
    );
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );

    expect(
      reportNamedConformanceSuiteEntry(
        manifest,
        fixture.suite_selector,
        {
          family: fixture.family_profile.family,
          supportedDialects: fixture.family_profile.supported_dialects,
          supportedPolicies: fixture.family_profile.supported_policies
        },
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        },
        {
          backend: 'kreuzberg-language-pack',
          supportsDialects: false,
          supportedPolicies: [{ surface: 'array', name: 'destination_preferred_array' }]
        }
      )
    ).toEqual(fixture.expected_entry);
  });

  it('conforms to the slice-48 named conformance suite plan-entry fixture', () => {
    const fixture = readFixture<NamedSuitePlanEntryFixture>(
      ...diagnosticsFixturePath('named_suite_plan_entry')
    );
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );

    expect(
      planNamedConformanceSuiteEntry(
        manifest,
        fixture.suite_selector,
        normalizeFamilyPlanContext(fixture.context as never)
      )
    ).toEqual(normalizeSuitePlan(fixture.expected_entry as never));
  });

  it('conforms to the slice-49 conformance family plan-context fixture', () => {
    const fixture = readFixture<FamilyPlanContextFixture>(
      ...diagnosticsFixturePath('family_plan_context')
    );

    expect(normalizeFamilyPlanContext(fixture.context as never)).toEqual({
      familyProfile: {
        family: 'json',
        supportedDialects: ['json', 'jsonc'],
        supportedPolicies: [
          { surface: 'array', name: 'destination_preferred_array' },
          { surface: 'fallback', name: 'trailing_comma_destination_fallback' }
        ]
      },
      featureProfile: {
        backend: 'kreuzberg-language-pack',
        supportsDialects: false,
        supportedPolicies: [{ surface: 'array', name: 'destination_preferred_array' }]
      }
    });
  });

  it('conforms to the slice-50 named conformance suite-plans fixture', () => {
    const fixture = readFixture<NamedSuitePlansFixture>(
      ...diagnosticsFixturePath('named_suite_plans')
    );
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );

    expect(
      planNamedConformanceSuites(
        manifest,
        Object.fromEntries(
          Object.entries(fixture.contexts).map(([family, context]) => [
            family,
            normalizeFamilyPlanContext(context as never)
          ])
        )
      )
    ).toEqual(fixture.expected_entries.map((entry) => normalizeSuitePlan(entry as never)));
  });

  it('conforms to the slice-126 source-family named suite-plans fixture', () => {
    const fixture = readFixture<{
      manifest: ConformanceManifest;
      contexts: Record<string, ConformanceFamilyPlanContext>;
      expected_entries: NamedConformanceSuitePlan[];
    }>('diagnostics', 'slice-126-source-family-named-suite-plans', 'source-named-suite-plans.json');

    expect(
      planNamedConformanceSuites(
        fixture.manifest,
        Object.fromEntries(
          Object.entries(fixture.contexts).map(([family, context]) => [
            family,
            normalizeFamilyPlanContext(context as never)
          ])
        )
      )
    ).toEqual(fixture.expected_entries.map((entry) => normalizeSuitePlan(entry as never)));
  });

  it('conforms to the slice-127 source-family native named suite-plans fixture', () => {
    const fixture = readFixture<{
      manifest: ConformanceManifest;
      contexts: Record<string, ConformanceFamilyPlanContext>;
      expected_entries: NamedConformanceSuitePlan[];
    }>(
      'diagnostics',
      'slice-127-source-family-native-suite-plans',
      'source-native-named-suite-plans.json'
    );

    expect(
      planNamedConformanceSuites(
        fixture.manifest,
        Object.fromEntries(
          Object.entries(fixture.contexts).map(([family, context]) => [
            family,
            normalizeFamilyPlanContext(context as never)
          ])
        )
      )
    ).toEqual(fixture.expected_entries.map((entry) => normalizeSuitePlan(entry as never)));
  });

  it('conforms to the slice-138 TOML family suite-definitions fixture', () => {
    const fixture = readFixture<{
      manifest: ConformanceManifest;
      suite_selectors: ConformanceSuiteSelector[];
      suite_definitions: ConformanceSuiteDefinition[];
    }>('diagnostics', 'slice-138-toml-family-suite-definitions', 'toml-suite-definitions.json');

    expect(conformanceSuiteSelectors(fixture.manifest)).toEqual(fixture.suite_selectors);
    expect(
      fixture.suite_selectors.map((selector) =>
        conformanceSuiteDefinition(fixture.manifest, selector)
      )
    ).toEqual(fixture.suite_definitions);
  });

  it('conforms to the slice-139 TOML family named suite-plans fixture', () => {
    const fixture = readFixture<{
      manifest: ConformanceManifest;
      contexts: Record<string, ConformanceFamilyPlanContext>;
      expected_entries: NamedConformanceSuitePlan[];
    }>(
      'diagnostics',
      'slice-139-toml-family-named-suite-plans',
      'typescript-toml-named-suite-plans.json'
    );

    expect(
      planNamedConformanceSuites(
        fixture.manifest,
        Object.fromEntries(
          Object.entries(fixture.contexts).map(([family, context]) => [
            family,
            normalizeFamilyPlanContext(context as never)
          ])
        )
      )
    ).toEqual(fixture.expected_entries.map((entry) => normalizeSuitePlan(entry as never)));
  });

  it('conforms to the slice-51 named conformance suite-results fixture', () => {
    const fixture = readFixture<NamedSuiteResultsFixture>(
      ...diagnosticsFixturePath('named_suite_results')
    );
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );

    expect(
      runNamedConformanceSuiteEntry(
        manifest,
        fixture.suite_selector,
        {
          family: fixture.family_profile.family,
          supportedDialects: fixture.family_profile.supported_dialects,
          supportedPolicies: fixture.family_profile.supported_policies
        },
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        },
        {
          backend: 'kreuzberg-language-pack',
          supportsDialects: false,
          supportedPolicies: [{ surface: 'array', name: 'destination_preferred_array' }]
        }
      )
    ).toEqual(normalizeSuiteResults(fixture.expected_entry as never));
  });

  it('conforms to the slice-52 planned named conformance suite-runner fixture', () => {
    const fixture = readFixture<NamedSuiteRunnerEntriesFixture>(
      ...diagnosticsFixturePath('named_suite_runner_entries')
    );
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const plans = planNamedConformanceSuites(
      manifest,
      Object.fromEntries(
        Object.entries(fixture.contexts).map(([family, context]) => [
          family,
          normalizeFamilyPlanContext(context as never)
        ])
      )
    );

    expect(
      runPlannedNamedConformanceSuites(plans, (run) => {
        const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
        return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
      })
    ).toEqual(fixture.expected_entries.map((entry) => normalizeSuiteResults(entry as never)));
  });

  it('conforms to the slice-53 planned named conformance suite-reports fixture', () => {
    const fixture = readFixture<NamedSuiteReportEntriesFixture>(
      ...diagnosticsFixturePath('named_suite_report_entries')
    );
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );
    const plans = planNamedConformanceSuites(
      manifest,
      Object.fromEntries(
        Object.entries(fixture.contexts).map(([family, context]) => [
          family,
          normalizeFamilyPlanContext(context as never)
        ])
      )
    );

    expect(
      reportPlannedNamedConformanceSuites(plans, (run) => {
        const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
        return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
      })
    ).toEqual(fixture.expected_entries);
  });

  it('conforms to the slice-54 named conformance suite-summary fixture', () => {
    const fixture = readFixture<NamedSuiteSummaryFixture>(
      ...diagnosticsFixturePath('named_suite_summary')
    );

    expect(summarizeNamedConformanceSuiteReports(fixture.entries)).toEqual(
      fixture.expected_summary
    );
  });

  it('conforms to the slice-55 named conformance suite-report envelope fixture', () => {
    const fixture = readFixture<NamedSuiteReportEnvelopeFixture>(
      ...diagnosticsFixturePath('named_suite_report_envelope')
    );

    expect(reportNamedConformanceSuiteEnvelope(fixture.entries)).toEqual(
      normalizeSuiteReportEnvelope(fixture.expected_report)
    );
  });

  it('conforms to the slice-56 named conformance suite-report manifest fixture', () => {
    const fixture = readFixture<NamedSuiteReportManifestFixture>(
      ...diagnosticsFixturePath('named_suite_report_manifest')
    );
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );

    expect(
      reportNamedConformanceSuiteManifest(
        manifest,
        Object.fromEntries(
          Object.entries(fixture.contexts).map(([family, context]) => [
            family,
            normalizeFamilyPlanContext(context as never)
          ])
        ),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeSuiteReportEnvelope(fixture.expected_report));
  });

  it('conforms to the slice-57 default family context fixture', () => {
    const fixture = readFixture<DefaultFamilyContextFixture>(
      ...diagnosticsFixturePath('default_family_context')
    );

    expect(
      defaultConformanceFamilyContext({
        family: fixture.family_profile.family,
        supportedDialects: fixture.family_profile.supported_dialects,
        supportedPolicies: fixture.family_profile.supported_policies
      })
    ).toEqual(normalizeFamilyPlanContext(fixture.expected_context as never));

    expect(
      resolveConformanceFamilyContext(fixture.family, {
        familyProfiles: {
          [fixture.family]: {
            family: fixture.family_profile.family,
            supportedDialects: fixture.family_profile.supported_dialects,
            supportedPolicies: fixture.family_profile.supported_policies
          }
        }
      }).diagnostics
    ).toEqual([normalizeDiagnostic(fixture.expected_diagnostic)]);
  });

  it('conforms to the slice-58 explicit family context mode fixture', () => {
    const fixture = readFixture<ExplicitFamilyContextModeFixture>(
      ...diagnosticsFixturePath('explicit_family_context_mode')
    );

    expect(
      resolveConformanceFamilyContext(
        'text',
        normalizeManifestPlanningOptions(fixture.options as never)
      ).diagnostics
    ).toEqual([normalizeDiagnostic(fixture.expected_diagnostic)]);
  });

  it('conforms to the slice-59 missing suite roles fixture', () => {
    const fixture = readFixture<MissingSuiteRolesFixture>(
      ...diagnosticsFixturePath('missing_suite_roles')
    );

    expect(
      planNamedConformanceSuitesWithDiagnostics(
        fixture.manifest,
        normalizeManifestPlanningOptions(fixture.options as never)
      ).diagnostics
    ).toContainEqual(normalizeDiagnostic(fixture.expected_diagnostic));
  });

  it('conforms to the slice-60 conformance manifest diagnostics fixture', () => {
    const fixture = readFixture<ConformanceManifestReportFixture>(
      ...diagnosticsFixturePath('conformance_manifest_report')
    );

    expect(
      reportConformanceManifest(
        fixture.manifest,
        normalizeManifestPlanningOptions(fixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeManifestReport(fixture.expected_report as never));
  });

  it('conforms to the slice-128 source-family manifest report fixture', () => {
    const fixture = readFixture<ConformanceManifestReportFixture>(
      'diagnostics',
      'slice-128-source-family-manifest-report',
      'source-manifest-report.json'
    );

    expect(
      reportConformanceManifest(
        fixture.manifest,
        normalizeManifestPlanningOptions(fixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeManifestReport(fixture.expected_report as never));
  });

  it('conforms to the slice-140 TOML family manifest report fixture', () => {
    const fixture = readFixture<ConformanceManifestReportFixture>(
      'diagnostics',
      'slice-140-toml-family-manifest-report',
      'typescript-toml-manifest-report.json'
    );

    expect(
      reportConformanceManifest(
        fixture.manifest,
        normalizeManifestPlanningOptions(fixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeManifestReport(fixture.expected_report as never));
  });

  it('conforms to the slice-144 YAML family suite-definitions fixture', () => {
    const fixture = readFixture<{
      manifest: ConformanceManifest;
      suite_selectors: ConformanceSuiteSelector[];
      suite_definitions: ConformanceSuiteDefinition[];
    }>('diagnostics', 'slice-144-yaml-family-suite-definitions', 'yaml-suite-definitions.json');

    expect(conformanceSuiteSelectors(fixture.manifest)).toEqual(fixture.suite_selectors);
    expect(
      fixture.suite_selectors.map((selector) =>
        conformanceSuiteDefinition(fixture.manifest, selector)
      )
    ).toEqual(fixture.suite_definitions);
  });

  it('conforms to the slice-145 YAML family named suite-plans fixture', () => {
    const fixture = readFixture<{
      manifest: ConformanceManifest;
      contexts: Record<string, ConformanceFamilyPlanContext>;
      expected_entries: NamedConformanceSuitePlan[];
    }>(
      'diagnostics',
      'slice-145-yaml-family-named-suite-plans',
      'typescript-yaml-named-suite-plans.json'
    );

    expect(
      planNamedConformanceSuites(
        fixture.manifest,
        Object.fromEntries(
          Object.entries(fixture.contexts).map(([family, context]) => [
            family,
            normalizeFamilyPlanContext(context as never)
          ])
        )
      )
    ).toEqual(fixture.expected_entries.map((entry) => normalizeSuitePlan(entry as never)));
  });

  it('conforms to the slice-146 YAML family manifest report fixture', () => {
    const fixture = readFixture<ConformanceManifestReportFixture>(
      'diagnostics',
      'slice-146-yaml-family-manifest-report',
      'typescript-yaml-manifest-report.json'
    );

    expect(
      reportConformanceManifest(
        fixture.manifest,
        normalizeManifestPlanningOptions(fixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeManifestReport(fixture.expected_report as never));
  });

  it('conforms to the slice-200 Markdown family suite-definitions fixture', () => {
    const fixture = readFixture<{
      manifest: ConformanceManifest;
      suite_selectors: ConformanceSuiteSelector[];
      suite_definitions: ConformanceSuiteDefinition[];
    }>(
      'diagnostics',
      'slice-200-markdown-family-suite-definitions',
      'markdown-suite-definitions.json'
    );

    expect(conformanceSuiteSelectors(fixture.manifest)).toEqual(fixture.suite_selectors);
    expect(
      fixture.suite_selectors.map((selector) =>
        conformanceSuiteDefinition(fixture.manifest, selector)
      )
    ).toEqual(fixture.suite_definitions);
  });

  it('conforms to the slice-201 Markdown family named suite-plans fixture', () => {
    const fixture = readFixture<{
      manifest: ConformanceManifest;
      contexts: Record<string, ConformanceFamilyPlanContext>;
      expected_entries: NamedConformanceSuitePlan[];
    }>(
      'diagnostics',
      'slice-201-markdown-family-named-suite-plans',
      'typescript-markdown-named-suite-plans.json'
    );

    expect(
      planNamedConformanceSuites(
        fixture.manifest,
        Object.fromEntries(
          Object.entries(fixture.contexts).map(([family, context]) => [
            family,
            normalizeFamilyPlanContext(context as never)
          ])
        )
      )
    ).toEqual(fixture.expected_entries.map((entry) => normalizeSuitePlan(entry as never)));
  });

  it('conforms to the slice-202 Markdown family manifest report fixture', () => {
    const fixture = readFixture<ConformanceManifestReportFixture>(
      'diagnostics',
      'slice-202-markdown-family-manifest-report',
      'typescript-markdown-manifest-report.json'
    );

    expect(
      reportConformanceManifest(
        fixture.manifest,
        normalizeManifestPlanningOptions(fixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeManifestReport(fixture.expected_report as never));
  });

  it('conforms to the slice-246 Markdown nested suite-definitions fixture', () => {
    const fixture = readFixture<{
      manifest: ConformanceManifest;
      suite_selectors: ConformanceSuiteSelector[];
      suite_definitions: ConformanceSuiteDefinition[];
    }>(
      'diagnostics',
      'slice-246-markdown-nested-suite-definitions',
      'markdown-nested-suite-definitions.json'
    );

    expect(conformanceSuiteSelectors(fixture.manifest)).toEqual(fixture.suite_selectors);
    expect(
      fixture.suite_selectors.map((selector) =>
        conformanceSuiteDefinition(fixture.manifest, selector)
      )
    ).toEqual(fixture.suite_definitions);
  });

  it('conforms to the slice-247 Markdown nested named suite-plans fixture', () => {
    const fixture = readFixture<{
      manifest: ConformanceManifest;
      contexts: Record<string, ConformanceFamilyPlanContext>;
      expected_entries: NamedConformanceSuitePlan[];
    }>(
      'diagnostics',
      'slice-247-markdown-nested-named-suite-plans',
      'markdown-nested-named-suite-plans.json'
    );

    expect(
      planNamedConformanceSuites(
        fixture.manifest,
        Object.fromEntries(
          Object.entries(fixture.contexts).map(([family, context]) => [
            family,
            normalizeFamilyPlanContext(context as never)
          ])
        )
      )
    ).toEqual(fixture.expected_entries.map((entry) => normalizeSuitePlan(entry as never)));
  });

  it('conforms to the slice-248 Markdown nested manifest report fixture', () => {
    const fixture = readFixture<ConformanceManifestReportFixture>(
      'diagnostics',
      'slice-248-markdown-nested-manifest-report',
      'markdown-nested-manifest-report.json'
    );

    expect(
      reportConformanceManifest(
        fixture.manifest,
        normalizeManifestPlanningOptions(fixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeManifestReport(fixture.expected_report as never));
  });

  it('conforms to the slice-249 Ruby nested suite-definitions fixture', () => {
    const fixture = readFixture<{
      manifest: ConformanceManifest;
      suite_selectors: ConformanceSuiteSelector[];
      suite_definitions: ConformanceSuiteDefinition[];
    }>(
      'diagnostics',
      'slice-249-ruby-nested-suite-definitions',
      'ruby-nested-suite-definitions.json'
    );

    expect(conformanceSuiteSelectors(fixture.manifest)).toEqual(fixture.suite_selectors);
    expect(
      fixture.suite_selectors.map((selector) =>
        conformanceSuiteDefinition(fixture.manifest, selector)
      )
    ).toEqual(fixture.suite_definitions);
  });

  it('conforms to the slice-250 Ruby nested named suite-plans fixture', () => {
    const fixture = readFixture<{
      manifest: ConformanceManifest;
      contexts: Record<string, ConformanceFamilyPlanContext>;
      expected_entries: NamedConformanceSuitePlan[];
    }>(
      'diagnostics',
      'slice-250-ruby-nested-named-suite-plans',
      'ruby-nested-named-suite-plans.json'
    );

    expect(
      planNamedConformanceSuites(
        fixture.manifest,
        Object.fromEntries(
          Object.entries(fixture.contexts).map(([family, context]) => [
            family,
            normalizeFamilyPlanContext(context as never)
          ])
        )
      )
    ).toEqual(fixture.expected_entries.map((entry) => normalizeSuitePlan(entry as never)));
  });

  it('conforms to the slice-251 Ruby nested manifest report fixture', () => {
    const fixture = readFixture<ConformanceManifestReportFixture>(
      'diagnostics',
      'slice-251-ruby-nested-manifest-report',
      'ruby-nested-manifest-report.json'
    );

    expect(
      reportConformanceManifest(
        fixture.manifest,
        normalizeManifestPlanningOptions(fixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeManifestReport(fixture.expected_report as never));
  });

  it('conforms to the slice-173 YAML family backend named suite-plans fixture', () => {
    const fixture = readFixture<{
      manifest: ConformanceManifest;
      contexts: Record<string, ConformanceFamilyPlanContext>;
      expected_entries: NamedConformanceSuitePlan[];
    }>(
      'diagnostics',
      'slice-173-yaml-family-backend-named-suite-plans',
      'typescript-yaml-backend-named-suite-plans.json'
    );

    expect(
      planNamedConformanceSuites(
        fixture.manifest,
        Object.fromEntries(
          Object.entries(fixture.contexts).map(([family, context]) => [
            family,
            normalizeFamilyPlanContext(context as never)
          ])
        )
      )
    ).toEqual(fixture.expected_entries.map((entry) => normalizeSuitePlan(entry as never)));
  });

  it('conforms to the slice-174 YAML family backend manifest report fixture', () => {
    const fixture = readFixture<ConformanceManifestReportFixture>(
      'diagnostics',
      'slice-174-yaml-family-backend-manifest-report',
      'typescript-yaml-backend-manifest-report.json'
    );

    expect(
      reportConformanceManifest(
        fixture.manifest,
        normalizeManifestPlanningOptions(fixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeManifestReport(fixture.expected_report as never));
  });

  it('conforms to the slice-185 YAML family polyglot backend named suite-plans fixture', () => {
    const fixture = readFixture<{
      manifest: ConformanceManifest;
      contexts: Record<string, ConformanceFamilyPlanContext>;
      expected_entries: NamedConformanceSuitePlan[];
    }>(
      'diagnostics',
      'slice-185-yaml-family-polyglot-backend-named-suite-plans',
      'typescript-yaml-polyglot-named-suite-plans.json'
    );

    expect(
      planNamedConformanceSuites(
        fixture.manifest,
        Object.fromEntries(
          Object.entries(fixture.contexts).map(([family, context]) => [
            family,
            normalizeFamilyPlanContext(context as never)
          ])
        )
      )
    ).toEqual(fixture.expected_entries.map((entry) => normalizeSuitePlan(entry as never)));
  });

  it('conforms to the slice-186 YAML family polyglot backend manifest report fixture', () => {
    const fixture = readFixture<ConformanceManifestReportFixture>(
      'diagnostics',
      'slice-186-yaml-family-polyglot-backend-manifest-report',
      'typescript-yaml-polyglot-manifest-report.json'
    );

    expect(
      reportConformanceManifest(
        fixture.manifest,
        normalizeManifestPlanningOptions(fixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeManifestReport(fixture.expected_report as never));
  });

  it('conforms to the slice-148 config-family aggregate manifest fixture', () => {
    const fixture = readFixture<{
      manifest: ConformanceManifest;
      suite_selectors: ConformanceSuiteSelector[];
      suite_definitions: ConformanceSuiteDefinition[];
    }>('diagnostics', 'slice-148-config-family-aggregate-manifest', 'config-family-aggregate.json');

    expect(conformanceSuiteSelectors(fixture.manifest)).toEqual(fixture.suite_selectors);
    expect(
      fixture.suite_selectors.map((selector) =>
        conformanceSuiteDefinition(fixture.manifest, selector)
      )
    ).toEqual(fixture.suite_definitions);
  });

  it('conforms to the slice-149 config-family aggregate suite-plans fixture', () => {
    const fixture = readFixture<{
      manifest: ConformanceManifest;
      contexts: Record<string, ConformanceFamilyPlanContext>;
      expected_entries: NamedConformanceSuitePlan[];
    }>(
      'diagnostics',
      'slice-149-config-family-aggregate-suite-plans',
      'config-family-aggregate-suite-plans.json'
    );

    expect(
      planNamedConformanceSuites(
        fixture.manifest,
        Object.fromEntries(
          Object.entries(fixture.contexts).map(([family, context]) => [
            family,
            normalizeFamilyPlanContext(context as never)
          ])
        )
      )
    ).toEqual(fixture.expected_entries.map((entry) => normalizeSuitePlan(entry as never)));
  });

  it('conforms to the slice-150 config-family aggregate manifest report fixture', () => {
    const fixture = readFixture<ConformanceManifestReportFixture>(
      'diagnostics',
      'slice-150-config-family-aggregate-manifest-report',
      'config-family-aggregate-manifest-report.json'
    );

    expect(
      reportConformanceManifest(
        fixture.manifest,
        normalizeManifestPlanningOptions(fixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeManifestReport(fixture.expected_report as never));
  });

  it('conforms to the aggregate config-family review-state fixtures', () => {
    const reviewStateFixture = readFixture<ConformanceManifestReviewStateFixture>(
      'diagnostics',
      'slice-151-config-family-aggregate-review-state',
      'config-family-aggregate-review-state.json'
    );
    const reviewedDefaultFixture = readFixture<ConformanceManifestReviewStateFixture>(
      'diagnostics',
      'slice-152-config-family-aggregate-reviewed-default',
      'config-family-aggregate-reviewed-default.json'
    );
    const replayFixture = readFixture<ConformanceManifestReviewStateFixture>(
      'diagnostics',
      'slice-153-config-family-aggregate-replay-application',
      'config-family-aggregate-replay-application.json'
    );

    expect(
      reviewConformanceManifest(
        reviewStateFixture.manifest,
        normalizeManifestReviewOptions(reviewStateFixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return (
            reviewStateFixture.executions[key] ?? {
              outcome: 'failed',
              messages: ['missing execution']
            }
          );
        }
      )
    ).toEqual(normalizeManifestReviewState(reviewStateFixture.expected_state as never));

    expect(
      reviewConformanceManifest(
        reviewedDefaultFixture.manifest,
        normalizeManifestReviewOptions(reviewedDefaultFixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return (
            reviewedDefaultFixture.executions[key] ?? {
              outcome: 'failed',
              messages: ['missing execution']
            }
          );
        }
      )
    ).toEqual(normalizeManifestReviewState(reviewedDefaultFixture.expected_state as never));

    expect(
      reviewConformanceManifest(
        replayFixture.manifest,
        normalizeManifestReviewOptions(replayFixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return (
            replayFixture.executions[key] ?? {
              outcome: 'failed',
              messages: ['missing execution']
            }
          );
        }
      )
    ).toEqual(normalizeManifestReviewState(replayFixture.expected_state as never));
  });

  it('conforms to the canonical stable-suite planning and review fixtures', () => {
    const plansFixture = readFixture<{
      manifest: ConformanceManifest;
      contexts: Record<string, ConformanceFamilyPlanContext>;
      expected_entries: NamedConformanceSuitePlan[];
    }>(
      'diagnostics',
      'slice-155-canonical-stable-suite-plans',
      'canonical-stable-suite-plans.json'
    );
    const reportFixture = readFixture<ConformanceManifestReportFixture>(
      'diagnostics',
      'slice-156-canonical-stable-suite-report',
      'canonical-stable-suite-report.json'
    );
    const reviewFixture = readFixture<ConformanceManifestReviewStateFixture>(
      'diagnostics',
      'slice-157-canonical-stable-suite-review-state',
      'canonical-stable-suite-review-state.json'
    );

    expect(
      planNamedConformanceSuites(
        plansFixture.manifest,
        Object.fromEntries(
          Object.entries(plansFixture.contexts).map(([family, context]) => [
            family,
            normalizeFamilyPlanContext(context as never)
          ])
        )
      )
    ).toEqual(plansFixture.expected_entries.map((entry) => normalizeSuitePlan(entry as never)));

    expect(
      reportConformanceManifest(
        reportFixture.manifest,
        normalizeManifestPlanningOptions(reportFixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return (
            reportFixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] }
          );
        }
      )
    ).toEqual(normalizeManifestReport(reportFixture.expected_report as never));

    expect(
      reviewConformanceManifest(
        reviewFixture.manifest,
        normalizeManifestReviewOptions(reviewFixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return (
            reviewFixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] }
          );
        }
      )
    ).toEqual(normalizeManifestReviewState(reviewFixture.expected_state as never));
  });

  it('conforms to the canonical stable-suite backend fixtures', () => {
    const plansFixture = readFixture<{
      manifest: ConformanceManifest;
      contexts: Record<string, ConformanceFamilyPlanContext>;
      expected_entries: NamedConformanceSuitePlan[];
    }>(
      'diagnostics',
      'slice-175-canonical-stable-suite-backend-plans',
      'typescript-canonical-stable-suite-backend-plans.json'
    );
    const reportFixture = readFixture<ConformanceManifestReportFixture>(
      'diagnostics',
      'slice-176-canonical-stable-suite-backend-report',
      'typescript-canonical-stable-suite-backend-report.json'
    );
    const reviewFixture = readFixture<ConformanceManifestReviewStateFixture>(
      'diagnostics',
      'slice-177-canonical-stable-suite-backend-review-state',
      'typescript-canonical-stable-suite-backend-review-state.json'
    );

    expect(
      planNamedConformanceSuites(
        plansFixture.manifest,
        Object.fromEntries(
          Object.entries(plansFixture.contexts).map(([family, context]) => [
            family,
            normalizeFamilyPlanContext(context as never)
          ])
        )
      )
    ).toEqual(plansFixture.expected_entries.map((entry) => normalizeSuitePlan(entry as never)));

    expect(
      reportConformanceManifest(
        reportFixture.manifest,
        normalizeManifestPlanningOptions(reportFixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return (
            reportFixture.executions[key] ?? {
              outcome: 'failed',
              messages: ['missing execution']
            }
          );
        }
      )
    ).toEqual(normalizeManifestReport(reportFixture.expected_report as never));

    expect(
      reviewConformanceManifest(
        reviewFixture.manifest,
        normalizeManifestReviewOptions(reviewFixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return (
            reviewFixture.executions[key] ?? {
              outcome: 'failed',
              messages: ['missing execution']
            }
          );
        }
      )
    ).toEqual(normalizeManifestReviewState(reviewFixture.expected_state as never));
  });

  it('conforms to the slice-129 source-family backend-restricted plans fixture', () => {
    const fixture = readFixture<{
      manifest: ConformanceManifest;
      contexts: Record<string, ConformanceFamilyPlanContext>;
      expected_entries: NamedConformanceSuitePlan[];
    }>(
      'diagnostics',
      'slice-129-source-family-backend-restricted-plans',
      'source-backend-restricted-plans.json'
    );

    expect(
      planNamedConformanceSuites(
        fixture.manifest,
        Object.fromEntries(
          Object.entries(fixture.contexts).map(([family, context]) => [
            family,
            normalizeFamilyPlanContext(context as never)
          ])
        )
      )
    ).toEqual(fixture.expected_entries.map((entry) => normalizeSuitePlan(entry as never)));
  });

  it('conforms to the slice-130 source-family backend-restricted report fixture', () => {
    const fixture = readFixture<ConformanceManifestReportFixture>(
      'diagnostics',
      'slice-130-source-family-backend-restricted-report',
      'source-backend-restricted-report.json'
    );

    expect(
      reportConformanceManifest(
        fixture.manifest,
        normalizeManifestPlanningOptions(fixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeManifestReport(fixture.expected_report as never));
  });

  it('conforms to the slice-131 canonical manifest source-family paths', () => {
    const manifest = readFixture<ConformanceManifest>(
      'conformance',
      'slice-24-manifest',
      'family-feature-profiles.json'
    );

    expect(conformanceFamilyFeatureProfilePath(manifest, 'typescript')).toEqual([
      'diagnostics',
      'slice-101-typescript-family-feature-profile',
      'typescript-feature-profile.json'
    ]);
    expect(conformanceFamilyFeatureProfilePath(manifest, 'rust')).toEqual([
      'diagnostics',
      'slice-105-rust-family-feature-profile',
      'rust-feature-profile.json'
    ]);
    expect(conformanceFamilyFeatureProfilePath(manifest, 'go')).toEqual([
      'diagnostics',
      'slice-109-go-family-feature-profile',
      'go-feature-profile.json'
    ]);
    expect(conformanceFixturePath(manifest, 'typescript', 'analysis')).toEqual([
      'typescript',
      'slice-102-analysis',
      'module-owners.json'
    ]);
    expect(conformanceFixturePath(manifest, 'rust', 'matching')).toEqual([
      'rust',
      'slice-107-matching',
      'path-equality.json'
    ]);
    expect(conformanceFixturePath(manifest, 'go', 'merge')).toEqual([
      'go',
      'slice-112-merge',
      'module-merge.json'
    ]);
  });

  it('conforms to the source-family review-state fixtures', () => {
    const fixtures = [
      readFixture<ConformanceManifestReviewStateFixture>(
        'diagnostics',
        'slice-158-source-family-review-state',
        'source-family-review-state.json'
      ),
      readFixture<ConformanceManifestReviewStateFixture>(
        'diagnostics',
        'slice-159-source-family-reviewed-default',
        'source-family-reviewed-default.json'
      ),
      readFixture<ConformanceManifestReviewStateFixture>(
        'diagnostics',
        'slice-160-source-family-replay-application',
        'source-family-replay-application.json'
      )
    ];

    for (const fixture of fixtures) {
      expect(
        reviewConformanceManifest(
          fixture.manifest,
          normalizeManifestReviewOptions(fixture.options as never),
          (run) => {
            const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
            return (
              fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] }
            );
          }
        )
      ).toEqual(normalizeManifestReviewState(fixture.expected_state as never));
    }
  });

  it('conforms to the canonical widened-suite fixtures', () => {
    const plansFixture = readFixture<{
      manifest: ConformanceManifest;
      contexts: Record<string, ConformanceFamilyPlanContext>;
      expected_entries: readonly NamedConformanceSuitePlan[];
    }>(
      'diagnostics',
      'slice-162-canonical-widened-suite-plans',
      'canonical-widened-suite-plans.json'
    );

    expect(
      planNamedConformanceSuites(
        plansFixture.manifest,
        Object.fromEntries(
          Object.entries(plansFixture.contexts).map(([family, context]) => [
            family,
            normalizeFamilyPlanContext(context as never)
          ])
        )
      )
    ).toEqual(plansFixture.expected_entries.map((entry) => normalizeSuitePlan(entry as never)));

    const reportFixture = readFixture<ConformanceManifestReportFixture>(
      'diagnostics',
      'slice-163-canonical-widened-suite-report',
      'canonical-widened-suite-report.json'
    );

    expect(
      reportConformanceManifest(
        reportFixture.manifest,
        normalizeManifestPlanningOptions(reportFixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return (
            reportFixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] }
          );
        }
      )
    ).toEqual(normalizeManifestReport(reportFixture.expected_report as never));

    const reviewFixtures = [
      readFixture<ConformanceManifestReviewStateFixture>(
        'diagnostics',
        'slice-164-canonical-widened-suite-review-state',
        'canonical-widened-suite-review-state.json'
      ),
      readFixture<ConformanceManifestReviewStateFixture>(
        'diagnostics',
        'slice-165-canonical-widened-suite-reviewed-default',
        'canonical-widened-suite-reviewed-default.json'
      ),
      readFixture<ConformanceManifestReviewStateFixture>(
        'diagnostics',
        'slice-166-canonical-widened-suite-replay-application',
        'canonical-widened-suite-replay-application.json'
      )
    ];

    for (const fixture of reviewFixtures) {
      expect(
        reviewConformanceManifest(
          fixture.manifest,
          normalizeManifestReviewOptions(fixture.options as never),
          (run) => {
            const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
            return (
              fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] }
            );
          }
        )
      ).toEqual(normalizeManifestReviewState(fixture.expected_state as never));
    }
  });

  it('conforms to the canonical widened-suite backend fixtures', () => {
    for (const [plansSlice, plansFile, reportSlice, reportFile, reviewFixtures] of [
      [
        'slice-178-canonical-widened-suite-backend-plans',
        'typescript-canonical-widened-suite-backend-plans.json',
        'slice-179-canonical-widened-suite-backend-report',
        'typescript-canonical-widened-suite-backend-report.json',
        [
          [
            'slice-180-canonical-widened-suite-backend-review-state',
            'typescript-canonical-widened-suite-backend-review-state.json'
          ],
          [
            'slice-181-canonical-widened-suite-backend-reviewed-default',
            'typescript-canonical-widened-suite-backend-reviewed-default.json'
          ],
          [
            'slice-182-canonical-widened-suite-backend-replay-application',
            'typescript-canonical-widened-suite-backend-replay-application.json'
          ]
        ]
      ],
      [
        'slice-187-canonical-widened-suite-polyglot-backend-plans',
        'typescript-canonical-widened-suite-polyglot-backend-plans.json',
        'slice-188-canonical-widened-suite-polyglot-backend-report',
        'typescript-canonical-widened-suite-polyglot-backend-report.json',
        [
          [
            'slice-189-canonical-widened-suite-polyglot-backend-review-state',
            'typescript-canonical-widened-suite-polyglot-backend-review-state.json'
          ],
          [
            'slice-190-canonical-widened-suite-polyglot-backend-reviewed-default',
            'typescript-canonical-widened-suite-polyglot-backend-reviewed-default.json'
          ],
          [
            'slice-191-canonical-widened-suite-polyglot-backend-replay-application',
            'typescript-canonical-widened-suite-polyglot-backend-replay-application.json'
          ]
        ]
      ]
    ] as const) {
      const plansFixture = readFixture<{
        manifest: ConformanceManifest;
        contexts: Record<string, ConformanceFamilyPlanContext>;
        expected_entries: NamedConformanceSuitePlan[];
      }>('diagnostics', plansSlice, plansFile);
      const reportFixture = readFixture<ConformanceManifestReportFixture>(
        'diagnostics',
        reportSlice,
        reportFile
      );

      expect(
        planNamedConformanceSuites(
          plansFixture.manifest,
          Object.fromEntries(
            Object.entries(plansFixture.contexts).map(([family, context]) => [
              family,
              normalizeFamilyPlanContext(context as never)
            ])
          )
        )
      ).toEqual(plansFixture.expected_entries.map((entry) => normalizeSuitePlan(entry as never)));

      expect(
        reportConformanceManifest(
          reportFixture.manifest,
          normalizeManifestPlanningOptions(reportFixture.options as never),
          (run) => {
            const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
            return (
              reportFixture.executions[key] ?? {
                outcome: 'failed',
                messages: ['missing execution']
              }
            );
          }
        )
      ).toEqual(normalizeManifestReport(reportFixture.expected_report as never));

      for (const [reviewSlice, reviewFile] of reviewFixtures) {
        const fixture = readFixture<ConformanceManifestReviewStateFixture>(
          'diagnostics',
          reviewSlice,
          reviewFile
        );

        expect(
          reviewConformanceManifest(
            fixture.manifest,
            normalizeManifestReviewOptions(fixture.options as never),
            (run) => {
              const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
              return (
                fixture.executions[key] ?? {
                  outcome: 'failed',
                  messages: ['missing execution']
                }
              );
            }
          )
        ).toEqual(normalizeManifestReviewState(fixture.expected_state as never));
      }
    }
  });

  it('conforms to the backend-sensitive aggregate fixtures', () => {
    const plansFixture = readFixture<{
      manifest: ConformanceManifest;
      contexts: Record<string, ConformanceFamilyPlanContext>;
      expected_entries: readonly NamedConformanceSuitePlan[];
    }>(
      'diagnostics',
      'slice-167-backend-sensitive-aggregate-suite-plans',
      'backend-sensitive-aggregate-suite-plans.json'
    );

    expect(
      planNamedConformanceSuites(
        plansFixture.manifest,
        Object.fromEntries(
          Object.entries(plansFixture.contexts).map(([family, context]) => [
            family,
            normalizeFamilyPlanContext(context as never)
          ])
        )
      )
    ).toEqual(plansFixture.expected_entries.map((entry) => normalizeSuitePlan(entry as never)));

    const reportFixtures = [
      readFixture<ConformanceManifestReportFixture>(
        'diagnostics',
        'slice-168-backend-sensitive-aggregate-tree-sitter-report',
        'backend-sensitive-aggregate-tree-sitter-report.json'
      ),
      readFixture<ConformanceManifestReportFixture>(
        'diagnostics',
        'slice-169-backend-sensitive-aggregate-native-report',
        'backend-sensitive-aggregate-native-report.json'
      )
    ];

    for (const fixture of reportFixtures) {
      expect(
        reportConformanceManifest(
          fixture.manifest,
          normalizeManifestPlanningOptions(fixture.options as never),
          (run) => {
            const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
            return (
              fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] }
            );
          }
        )
      ).toEqual(normalizeManifestReport(fixture.expected_report as never));
    }

    const reviewFixtures = [
      readFixture<ConformanceManifestReviewStateFixture>(
        'diagnostics',
        'slice-192-backend-sensitive-aggregate-tree-sitter-review-state',
        'backend-sensitive-aggregate-tree-sitter-review-state.json'
      ),
      readFixture<ConformanceManifestReviewStateFixture>(
        'diagnostics',
        'slice-193-backend-sensitive-aggregate-native-review-state',
        'backend-sensitive-aggregate-native-review-state.json'
      )
    ];

    for (const fixture of reviewFixtures) {
      expect(
        reviewConformanceManifest(
          fixture.manifest,
          normalizeManifestReviewOptions(fixture.options as never),
          (run) => {
            const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
            return (
              fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] }
            );
          }
        )
      ).toEqual(normalizeManifestReviewState(fixture.expected_state as never));
    }
  });

  it('conforms to the slice-61 review host hints fixture', () => {
    const fixture = readFixture<ReviewHostHintsFixture>(
      ...diagnosticsFixturePath('review_host_hints')
    );

    expect(
      conformanceReviewHostHints(normalizeManifestReviewOptions(fixture.options as never))
    ).toEqual(normalizeReviewHostHints(fixture.expected_hints));
  });

  it('conforms to the slice-62 family-context review request fixture', () => {
    const fixture = readFixture<FamilyContextReviewRequestFixture>(
      ...diagnosticsFixturePath('family_context_review_request')
    );

    const reviewed = reviewConformanceFamilyContext(
      fixture.family,
      normalizeManifestReviewOptions(fixture.options as never)
    );

    expect(reviewRequestIdForFamilyContext(fixture.family)).toEqual(fixture.expected_request.id);
    expect(reviewed.diagnostics).toEqual([normalizeDiagnostic(fixture.expected_diagnostic)]);
    expect(reviewed.requests).toEqual([normalizeReviewRequest(fixture.expected_request)]);
  });

  it('conforms to the slice-77 family-context review proposal fixture', () => {
    const fixture = readFixture<FamilyContextReviewRequestFixture>(
      ...diagnosticsFixturePath('family_context_review_proposal')
    );

    const reviewed = reviewConformanceFamilyContext(
      fixture.family,
      normalizeManifestReviewOptions(fixture.options as never)
    );

    expect(reviewed.requests).toEqual([normalizeReviewRequest(fixture.expected_request)]);
  });

  it('conforms to the slice-78 family-context explicit review decision fixture', () => {
    const fixture = readFixture<FamilyContextExplicitReviewDecisionFixture>(
      ...diagnosticsFixturePath('family_context_explicit_review_decision')
    );

    const reviewed = reviewConformanceFamilyContext(
      fixture.family,
      normalizeManifestReviewOptions(fixture.options as never)
    );

    expect(reviewed.context).toEqual(normalizeFamilyPlanContext(fixture.expected_context));
    expect(reviewed.appliedDecisions).toEqual(
      fixture.expected_applied_decisions.map((decision) => normalizeReviewDecision(decision))
    );
    expect(reviewed.diagnostics).toEqual([]);
    expect(reviewed.requests).toEqual([]);
  });

  it('conforms to the slice-63 conformance manifest review-state fixture', () => {
    const fixture = readFixture<ConformanceManifestReviewStateFixture>(
      ...diagnosticsFixturePath('conformance_manifest_review_state')
    );

    expect(
      reviewConformanceManifest(
        fixture.manifest,
        normalizeManifestReviewOptions(fixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeManifestReviewState(fixture.expected_state as never));

    expect(
      conformanceManifestReplayContext(
        fixture.manifest,
        normalizeManifestReviewOptions(fixture.options as never)
      )
    ).toEqual(normalizeReviewReplayContext(fixture.expected_state.replay_context));
  });

  it('conforms to the slice-64 reviewed default-context fixture', () => {
    const fixture = readFixture<ConformanceManifestReviewStateFixture>(
      ...diagnosticsFixturePath('reviewed_default_context')
    );

    expect(
      reviewConformanceManifest(
        fixture.manifest,
        normalizeManifestReviewOptions(fixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeManifestReviewState(fixture.expected_state as never));
  });

  it('conforms to the slice-65 review replay compatibility fixture', () => {
    const fixture = readFixture<ReviewReplayCompatibilityFixture>(
      ...diagnosticsFixturePath('review_replay_compatibility')
    );
    const current = normalizeReviewReplayContext(fixture.current_context);

    expect(
      reviewReplayContextCompatible(
        current,
        normalizeReviewReplayContext(fixture.compatible_context)
      )
    ).toBe(true);
    expect(
      reviewReplayContextCompatible(
        current,
        normalizeReviewReplayContext(fixture.incompatible_context)
      )
    ).toBe(false);
    expect(reviewReplayContextCompatible(current, undefined)).toBe(false);
  });

  it('conforms to the slice-66 review replay rejection fixture', () => {
    const fixture = readFixture<ConformanceManifestReviewStateFixture>(
      ...diagnosticsFixturePath('review_replay_rejection')
    );

    expect(
      reviewConformanceManifest(
        fixture.manifest,
        normalizeManifestReviewOptions(fixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeManifestReviewState(fixture.expected_state as never));
  });

  it('conforms to the slice-67 review request ids fixture', () => {
    const fixture = readFixture<ReviewRequestIdsFixture>(
      ...diagnosticsFixturePath('review_request_ids')
    );

    expect(
      conformanceManifestReviewRequestIds(
        fixture.manifest,
        normalizeManifestReviewOptions(fixture.options as never)
      )
    ).toEqual(fixture.expected_request_ids);
  });

  it('conforms to the slice-68 stale review decision fixture', () => {
    const fixture = readFixture<ConformanceManifestReviewStateFixture>(
      ...diagnosticsFixturePath('stale_review_decision')
    );

    expect(
      reviewConformanceManifest(
        fixture.manifest,
        normalizeManifestReviewOptions(fixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeManifestReviewState(fixture.expected_state as never));
  });

  it('conforms to the slice-69 review replay bundle fixture', () => {
    const fixture = readFixture<ReviewReplayBundleFixture>(
      ...diagnosticsFixturePath('review_replay_bundle')
    );

    expect(
      reviewReplayBundleInputs(
        normalizeManifestReviewOptions({
          review_replay_bundle: fixture.replay_bundle
        })
      )
    ).toEqual({
      replayContext: normalizeReviewReplayContext(fixture.replay_bundle.replay_context),
      decisions: fixture.replay_bundle.decisions.map((decision) =>
        normalizeReviewDecision(decision)
      ),
      reviewedNestedExecutions: []
    });
  });

  it('conforms to the slice-305 review replay bundle reviewed nested executions fixture', () => {
    const fixture = readFixture<ReviewReplayBundleFixture>(
      ...diagnosticsFixturePath('review_replay_bundle_reviewed_nested_executions')
    );

    expect(
      reviewReplayBundleInputs(
        normalizeManifestReviewOptions({
          review_replay_bundle: fixture.replay_bundle
        })
      )
    ).toEqual({
      replayContext: normalizeReviewReplayContext(fixture.replay_bundle.replay_context),
      decisions: fixture.replay_bundle.decisions.map((decision) =>
        normalizeReviewDecision(decision)
      ),
      reviewedNestedExecutions: (fixture.replay_bundle.reviewed_nested_executions ?? []).map(
        (execution) => normalizeReviewedNestedExecution(execution)
      )
    });
  });

  it('conforms to the slice-70 review replay bundle application fixture', () => {
    const fixture = readFixture<ConformanceManifestReviewStateFixture>(
      ...diagnosticsFixturePath('review_replay_bundle_application')
    );

    expect(
      reviewConformanceManifest(
        fixture.manifest,
        normalizeManifestReviewOptions(fixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeManifestReviewState(fixture.expected_state as never));
  });

  it('conforms to the slice-209 surface-ownership fixture', () => {
    const surfaceFixture = readFixture<SurfaceOwnershipFixture>(
      ...diagnosticsFixturePath('surface_ownership')
    );

    expect(JSON.parse(JSON.stringify(normalizeDiscoveredSurface(surfaceFixture.surface)))).toEqual(
      normalizeDiscoveredSurface(surfaceFixture.surface)
    );
  });

  it('conforms to the slice-210 delegated child-operation fixture', () => {
    const childOperationFixture = readFixture<DelegatedChildOperationFixture>(
      ...diagnosticsFixturePath('delegated_child_operation')
    );

    expect(
      JSON.parse(JSON.stringify(normalizeDelegatedChildOperation(childOperationFixture.operation)))
    ).toEqual(normalizeDelegatedChildOperation(childOperationFixture.operation));
  });

  it('conforms to the slice-419 structured-edit structure-profile fixture', () => {
    const fixture = readFixture<StructuredEditStructureProfileFixture>(
      ...diagnosticsFixturePath('structured_edit_structure_profile')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            profile: normalizeStructuredEditStructureProfile(entry.profile)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        profile: normalizeStructuredEditStructureProfile(entry.profile)
      }))
    );
  });

  it('conforms to the slice-420 structured-edit selection-profile fixture', () => {
    const fixture = readFixture<StructuredEditSelectionProfileFixture>(
      ...diagnosticsFixturePath('structured_edit_selection_profile')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            profile: normalizeStructuredEditSelectionProfile(entry.profile)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        profile: normalizeStructuredEditSelectionProfile(entry.profile)
      }))
    );
  });

  it('conforms to the slice-421 structured-edit match-profile fixture', () => {
    const fixture = readFixture<StructuredEditMatchProfileFixture>(
      ...diagnosticsFixturePath('structured_edit_match_profile')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            profile: normalizeStructuredEditMatchProfile(entry.profile)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        profile: normalizeStructuredEditMatchProfile(entry.profile)
      }))
    );
  });

  it('conforms to the slice-422 structured-edit operation-profile fixture', () => {
    const fixture = readFixture<StructuredEditOperationProfileFixture>(
      ...diagnosticsFixturePath('structured_edit_operation_profile')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            profile: normalizeStructuredEditOperationProfile(entry.profile)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        profile: normalizeStructuredEditOperationProfile(entry.profile)
      }))
    );
  });

  it('conforms to the slice-423 structured-edit destination-profile fixture', () => {
    const fixture = readFixture<StructuredEditDestinationProfileFixture>(
      ...diagnosticsFixturePath('structured_edit_destination_profile')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            profile: normalizeStructuredEditDestinationProfile(entry.profile)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        profile: normalizeStructuredEditDestinationProfile(entry.profile)
      }))
    );
  });

  it('conforms to the slice-426 structured-edit request fixture', () => {
    const fixture = readFixture<StructuredEditRequestFixture>(
      ...diagnosticsFixturePath('structured_edit_request')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            request: normalizeStructuredEditRequest(entry.request)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        request: normalizeStructuredEditRequest(entry.request)
      }))
    );
  });

  it('conforms to the slice-427 structured-edit result fixture', () => {
    const fixture = readFixture<StructuredEditResultFixture>(
      ...diagnosticsFixturePath('structured_edit_result')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            result: normalizeStructuredEditResult(entry.result)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        result: normalizeStructuredEditResult(entry.result)
      }))
    );
  });

  it('conforms to the slice-432 structured-edit application fixture', () => {
    const fixture = readFixture<StructuredEditApplicationFixture>(
      ...diagnosticsFixturePath('structured_edit_application')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            application: normalizeStructuredEditApplication(entry.application)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        application: normalizeStructuredEditApplication(entry.application)
      }))
    );
  });

  it('conforms to the slice-435 structured-edit transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditApplicationEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_application_envelope')
    );
    const application = normalizeStructuredEditApplication(fixture.structured_edit_application);
    const expected = normalizeStructuredEditApplicationEnvelope(fixture.expected_envelope);

    expect(structuredEditApplicationEnvelope(application)).toEqual(expected);
    expect(importStructuredEditApplicationEnvelope(expected)).toEqual({ application });
  });

  it('conforms to the slice-436 structured-edit transport rejection fixture', () => {
    const fixture = readFixture<StructuredEditApplicationEnvelopeRejectionFixture>(
      ...diagnosticsFixturePath('structured_edit_application_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditApplicationEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-437 structured-edit envelope application fixture', () => {
    const fixture = readFixture<StructuredEditApplicationEnvelopeApplicationFixture>(
      ...diagnosticsFixturePath('structured_edit_application_envelope_application')
    );

    expect(
      importStructuredEditApplicationEnvelope(
        normalizeStructuredEditApplicationEnvelope(fixture.structured_edit_application_envelope)
      )
    ).toEqual({
      application: normalizeStructuredEditApplication(fixture.expected_application)
    });

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditApplicationEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-684 structured-edit request transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditRequestEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_request_envelope')
    );
    const request = normalizeStructuredEditRequest(fixture.structured_edit_request);
    const expected = normalizeStructuredEditRequestEnvelope(fixture.expected_envelope);

    expect(structuredEditRequestEnvelope(request)).toEqual(expected);
    expect(importStructuredEditRequestEnvelope(expected)).toEqual({ request });
  });

  it('conforms to the slice-685 structured-edit request transport rejection fixture', () => {
    const fixture = readFixture<StructuredEditRequestEnvelopeRejectionFixture>(
      ...diagnosticsFixturePath('structured_edit_request_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditRequestEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-686 structured-edit request envelope application fixture', () => {
    const fixture = readFixture<StructuredEditRequestEnvelopeApplicationFixture>(
      ...diagnosticsFixturePath('structured_edit_request_envelope_application')
    );

    expect(
      importStructuredEditRequestEnvelope(
        normalizeStructuredEditRequestEnvelope(fixture.structured_edit_request_envelope)
      )
    ).toEqual({
      request: normalizeStructuredEditRequest(fixture.expected_request)
    });

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditRequestEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-915 structured-edit profile promotion envelope fixture', () => {
    const fixture = readFixture<StructuredEditProfilePromotionEnvelopeFixture>(
      'diagnostics',
      'slice-915-structured-edit-profile-promotion-envelope',
      'structured-edit-profile-promotion-envelope.json'
    );
    const request = normalizeStructuredEditRequest(fixture.structured_edit_request);
    const requestEnvelope = {
      ...structuredEditRequestEnvelope(request),
      profile_id: fixture.expected_request_envelope.profile_id,
      minimum_profile_status: fixture.expected_request_envelope.minimum_profile_status,
      promotion_policy_id: fixture.expected_request_envelope.promotion_policy_id
    };
    expect(requestEnvelope).toEqual(
      normalizeStructuredEditRequestEnvelope(fixture.expected_request_envelope)
    );
    expect(profileSelectionRequirementFromRequestEnvelope(requestEnvelope)).toEqual(
      fixture.profile_selection_requirement
    );

    const report = normalizeStructuredEditExecutionReport(fixture.structured_edit_execution_report);
    expect(structuredEditExecutionReportEnvelope(report)).toEqual(
      normalizeStructuredEditExecutionReportEnvelope(fixture.expected_execution_report_envelope)
    );
    expect(report.profile_selection_decision?.rejection_code).toBe(fixture.expected.rejection_code);
    expect(report.profile_blocking_reasons).toHaveLength(
      fixture.expected.profile_blocking_reason_count
    );
  });

  it('conforms to the slice-438 structured-edit execution report fixture', () => {
    const fixture = readFixture<StructuredEditExecutionReportFixture>(
      ...diagnosticsFixturePath('structured_edit_execution_report')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            report: normalizeStructuredEditExecutionReport(entry.report)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        report: normalizeStructuredEditExecutionReport(entry.report)
      }))
    );
  });

  it('conforms to the slice-453 structured-edit provider execution request fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionRequestFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_request')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            executionRequest: normalizeStructuredEditProviderExecutionRequest(
              entry.execution_request
            )
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        executionRequest: normalizeStructuredEditProviderExecutionRequest(entry.execution_request)
      }))
    );
  });

  it('conforms to the slice-454 structured-edit provider execution request transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionRequestEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_request_envelope')
    );
    const executionRequest = normalizeStructuredEditProviderExecutionRequest(
      fixture.structured_edit_provider_execution_request
    );
    const expected = normalizeStructuredEditProviderExecutionRequestEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderExecutionRequestEnvelope(executionRequest)).toEqual(expected);
    expect(importStructuredEditProviderExecutionRequestEnvelope(expected)).toEqual({
      executionRequest
    });
  });

  it('conforms to the slice-455 structured-edit provider execution request transport rejection fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionRequestEnvelopeRejectionFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_request_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditProviderExecutionRequestEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-456 structured-edit provider execution request envelope application fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionRequestEnvelopeApplicationFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_request_envelope_application')
    );

    expect(
      importStructuredEditProviderExecutionRequestEnvelope(
        normalizeStructuredEditProviderExecutionRequestEnvelope(
          fixture.structured_edit_provider_execution_request_envelope
        )
      )
    ).toEqual({
      executionRequest: normalizeStructuredEditProviderExecutionRequest(
        fixture.expected_execution_request
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditProviderExecutionRequestEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-461 structured-edit provider execution application fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionApplicationFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_application')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            application: normalizeStructuredEditProviderExecutionApplication(entry.application)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        application: normalizeStructuredEditProviderExecutionApplication(entry.application)
      }))
    );
  });

  it('conforms to the slice-469 structured-edit provider execution dispatch fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionDispatchFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_dispatch')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            dispatch: normalizeStructuredEditProviderExecutionDispatch(entry.dispatch)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        dispatch: normalizeStructuredEditProviderExecutionDispatch(entry.dispatch)
      }))
    );
  });

  it('conforms to the slice-470 structured-edit provider execution dispatch transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionDispatchEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_dispatch_envelope')
    );
    const dispatch = normalizeStructuredEditProviderExecutionDispatch(
      fixture.structured_edit_provider_execution_dispatch
    );
    const expected = normalizeStructuredEditProviderExecutionDispatchEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderExecutionDispatchEnvelope(dispatch)).toEqual(expected);
    expect(importStructuredEditProviderExecutionDispatchEnvelope(expected)).toEqual({
      providerExecutionDispatch: dispatch
    });
  });

  it('conforms to the slice-471 structured-edit provider execution dispatch transport rejection fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionDispatchEnvelopeRejectionFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_dispatch_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditProviderExecutionDispatchEnvelope(rejectionCase.envelope)).toEqual(
        {
          error: rejectionCase.expected_error
        }
      );
    }
  });

  it('conforms to the slice-472 structured-edit provider execution dispatch envelope application fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionDispatchEnvelopeApplicationFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_dispatch_envelope_application')
    );

    expect(
      importStructuredEditProviderExecutionDispatchEnvelope(
        normalizeStructuredEditProviderExecutionDispatchEnvelope(
          fixture.structured_edit_provider_execution_dispatch_envelope
        )
      )
    ).toEqual({
      providerExecutionDispatch: normalizeStructuredEditProviderExecutionDispatch(
        fixture.expected_dispatch
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditProviderExecutionDispatchEnvelope(rejectionCase.envelope)).toEqual(
        {
          error: rejectionCase.expected_error
        }
      );
    }
  });

  it('conforms to the slice-477 structured-edit provider execution outcome fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionOutcomeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_outcome')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            outcome: normalizeStructuredEditProviderExecutionOutcome(entry.outcome)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        outcome: normalizeStructuredEditProviderExecutionOutcome(entry.outcome)
      }))
    );
  });

  it('conforms to the slice-478 structured-edit provider execution outcome transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionOutcomeEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_outcome_envelope')
    );
    const outcome = normalizeStructuredEditProviderExecutionOutcome(
      fixture.structured_edit_provider_execution_outcome
    );
    const expected = normalizeStructuredEditProviderExecutionOutcomeEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderExecutionOutcomeEnvelope(outcome)).toEqual(expected);
    expect(importStructuredEditProviderExecutionOutcomeEnvelope(expected)).toEqual({
      providerExecutionOutcome: outcome
    });
  });

  it('conforms to the slice-479 structured-edit provider execution outcome transport rejection fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionOutcomeEnvelopeRejectionFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_outcome_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditProviderExecutionOutcomeEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-480 structured-edit provider execution outcome envelope application fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionOutcomeEnvelopeApplicationFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_outcome_envelope_application')
    );

    expect(
      importStructuredEditProviderExecutionOutcomeEnvelope(
        normalizeStructuredEditProviderExecutionOutcomeEnvelope(
          fixture.structured_edit_provider_execution_outcome_envelope
        )
      )
    ).toEqual({
      providerExecutionOutcome: normalizeStructuredEditProviderExecutionOutcome(
        fixture.expected_outcome
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditProviderExecutionOutcomeEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-481 structured-edit provider batch execution outcome fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionOutcomeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_outcome')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            batchOutcome: normalizeStructuredEditProviderBatchExecutionOutcome(entry.batch_outcome)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        batchOutcome: normalizeStructuredEditProviderBatchExecutionOutcome(entry.batch_outcome)
      }))
    );
  });

  it('conforms to the slice-482 structured-edit provider batch execution outcome transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionOutcomeEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_outcome_envelope')
    );
    const batchOutcome = normalizeStructuredEditProviderBatchExecutionOutcome(
      fixture.structured_edit_provider_batch_execution_outcome
    );
    const expected = normalizeStructuredEditProviderBatchExecutionOutcomeEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderBatchExecutionOutcomeEnvelope(batchOutcome)).toEqual(expected);
    expect(importStructuredEditProviderBatchExecutionOutcomeEnvelope(expected)).toEqual({
      batchOutcome
    });
  });

  it('conforms to the slice-483 structured-edit provider batch execution outcome transport rejection fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionOutcomeEnvelopeRejectionFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_outcome_envelope_rejection'
        )
      );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionOutcomeEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-484 structured-edit provider batch execution outcome envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionOutcomeEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_outcome_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderBatchExecutionOutcomeEnvelope(
        normalizeStructuredEditProviderBatchExecutionOutcomeEnvelope(
          fixture.structured_edit_provider_batch_execution_outcome_envelope
        )
      )
    ).toEqual({
      batchOutcome: normalizeStructuredEditProviderBatchExecutionOutcome(
        fixture.expected_batch_outcome
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionOutcomeEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-485 structured-edit provider execution provenance fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionProvenanceFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_provenance')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            provenance: normalizeStructuredEditProviderExecutionProvenance(entry.provenance)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        provenance: normalizeStructuredEditProviderExecutionProvenance(entry.provenance)
      }))
    );
  });

  it('conforms to the slice-486 structured-edit provider execution provenance transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionProvenanceEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_provenance_envelope')
    );
    const provenance = normalizeStructuredEditProviderExecutionProvenance(
      fixture.structured_edit_provider_execution_provenance
    );
    const expected = normalizeStructuredEditProviderExecutionProvenanceEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderExecutionProvenanceEnvelope(provenance)).toEqual(expected);
    expect(importStructuredEditProviderExecutionProvenanceEnvelope(expected)).toEqual({
      provenance
    });
  });

  it('conforms to the slice-487 structured-edit provider execution provenance transport rejection fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionProvenanceEnvelopeRejectionFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_provenance_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionProvenanceEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-488 structured-edit provider execution provenance envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderExecutionProvenanceEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_execution_provenance_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderExecutionProvenanceEnvelope(
        normalizeStructuredEditProviderExecutionProvenanceEnvelope(
          fixture.structured_edit_provider_execution_provenance_envelope
        )
      )
    ).toEqual({
      provenance: normalizeStructuredEditProviderExecutionProvenance(fixture.expected_provenance)
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionProvenanceEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-489 structured-edit provider batch execution provenance fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionProvenanceFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_provenance')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            batchProvenance: normalizeStructuredEditProviderBatchExecutionProvenance(
              entry.batch_provenance
            )
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        batchProvenance: normalizeStructuredEditProviderBatchExecutionProvenance(
          entry.batch_provenance
        )
      }))
    );
  });

  it('conforms to the slice-490 structured-edit provider batch execution provenance transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionProvenanceEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_provenance_envelope')
    );
    const batchProvenance = normalizeStructuredEditProviderBatchExecutionProvenance(
      fixture.structured_edit_provider_batch_execution_provenance
    );
    const expected = normalizeStructuredEditProviderBatchExecutionProvenanceEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderBatchExecutionProvenanceEnvelope(batchProvenance)).toEqual(
      expected
    );
    expect(importStructuredEditProviderBatchExecutionProvenanceEnvelope(expected)).toEqual({
      batchProvenance
    });
  });

  it('conforms to the slice-491 structured-edit provider batch execution provenance transport rejection fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionProvenanceEnvelopeRejectionFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_provenance_envelope_rejection'
        )
      );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionProvenanceEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-492 structured-edit provider batch execution provenance envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionProvenanceEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_provenance_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderBatchExecutionProvenanceEnvelope(
        normalizeStructuredEditProviderBatchExecutionProvenanceEnvelope(
          fixture.structured_edit_provider_batch_execution_provenance_envelope
        )
      )
    ).toEqual({
      batchProvenance: normalizeStructuredEditProviderBatchExecutionProvenance(
        fixture.expected_batch_provenance
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionProvenanceEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-493 structured-edit provider execution replay bundle fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionReplayBundleFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_replay_bundle')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            replayBundle: normalizeStructuredEditProviderExecutionReplayBundle(entry.replay_bundle)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        replayBundle: normalizeStructuredEditProviderExecutionReplayBundle(entry.replay_bundle)
      }))
    );
  });

  it('conforms to the slice-494 structured-edit provider execution replay bundle transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionReplayBundleEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_replay_bundle_envelope')
    );
    const replayBundle = normalizeStructuredEditProviderExecutionReplayBundle(
      fixture.structured_edit_provider_execution_replay_bundle
    );
    const expected = normalizeStructuredEditProviderExecutionReplayBundleEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderExecutionReplayBundleEnvelope(replayBundle)).toEqual(expected);
    expect(importStructuredEditProviderExecutionReplayBundleEnvelope(expected)).toEqual({
      replayBundle
    });
  });

  it('conforms to the slice-495 structured-edit provider execution replay bundle transport rejection fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderExecutionReplayBundleEnvelopeRejectionFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_execution_replay_bundle_envelope_rejection'
        )
      );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReplayBundleEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-496 structured-edit provider execution replay bundle envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderExecutionReplayBundleEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_execution_replay_bundle_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderExecutionReplayBundleEnvelope(
        normalizeStructuredEditProviderExecutionReplayBundleEnvelope(
          fixture.structured_edit_provider_execution_replay_bundle_envelope
        )
      )
    ).toEqual({
      replayBundle: normalizeStructuredEditProviderExecutionReplayBundle(
        fixture.expected_replay_bundle
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReplayBundleEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-497 structured-edit provider batch execution replay bundle fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionReplayBundleFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_replay_bundle')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            batchReplayBundle: normalizeStructuredEditProviderBatchExecutionReplayBundle(
              entry.batch_replay_bundle
            )
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        batchReplayBundle: normalizeStructuredEditProviderBatchExecutionReplayBundle(
          entry.batch_replay_bundle
        )
      }))
    );
  });

  it('conforms to the slice-498 structured-edit provider batch execution replay bundle transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionReplayBundleEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_replay_bundle_envelope')
    );
    const batchReplayBundle = normalizeStructuredEditProviderBatchExecutionReplayBundle(
      fixture.structured_edit_provider_batch_execution_replay_bundle
    );
    const expected = normalizeStructuredEditProviderBatchExecutionReplayBundleEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderBatchExecutionReplayBundleEnvelope(batchReplayBundle)).toEqual(
      expected
    );
    expect(importStructuredEditProviderBatchExecutionReplayBundleEnvelope(expected)).toEqual({
      batchReplayBundle
    });
  });

  it('conforms to the slice-499 structured-edit provider batch execution replay bundle transport rejection fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionReplayBundleEnvelopeRejectionFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_replay_bundle_envelope_rejection'
        )
      );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReplayBundleEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-500 structured-edit provider batch execution replay bundle envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionReplayBundleEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_replay_bundle_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderBatchExecutionReplayBundleEnvelope(
        normalizeStructuredEditProviderBatchExecutionReplayBundleEnvelope(
          fixture.structured_edit_provider_batch_execution_replay_bundle_envelope
        )
      )
    ).toEqual({
      batchReplayBundle: normalizeStructuredEditProviderBatchExecutionReplayBundle(
        fixture.expected_batch_replay_bundle
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReplayBundleEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-501 structured-edit provider executor profile fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutorProfileFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_executor_profile')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            executorProfile: normalizeStructuredEditProviderExecutorProfile(entry.executor_profile)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        executorProfile: normalizeStructuredEditProviderExecutorProfile(entry.executor_profile)
      }))
    );
  });

  it('conforms to the slice-693 structured-edit provider executor operation triad profile fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutorOperationTriadProfileFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_executor_operation_triad_profile')
    );

    expect(fixture.metadata.canonical_operation_kinds).toEqual(['insert', 'replace', 'delete']);
    expect(fixture.metadata.remove_alias_encoded).toBe(false);
    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            executorProfile: normalizeStructuredEditProviderExecutorProfile(entry.executor_profile)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        executorProfile: normalizeStructuredEditProviderExecutorProfile(entry.executor_profile)
      }))
    );
  });

  it('conforms to the slice-502 structured-edit provider executor profile transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutorProfileEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_executor_profile_envelope')
    );
    const executorProfile = normalizeStructuredEditProviderExecutorProfile(
      fixture.structured_edit_provider_executor_profile
    );
    const expected = normalizeStructuredEditProviderExecutorProfileEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderExecutorProfileEnvelope(executorProfile)).toEqual(expected);
    expect(importStructuredEditProviderExecutorProfileEnvelope(expected)).toEqual({
      executorProfile
    });
  });

  it('conforms to the slice-503 structured-edit provider executor profile transport rejection fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutorProfileEnvelopeRejectionFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_executor_profile_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditProviderExecutorProfileEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-504 structured-edit provider executor profile envelope application fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutorProfileEnvelopeApplicationFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_executor_profile_envelope_application')
    );

    expect(
      importStructuredEditProviderExecutorProfileEnvelope(
        normalizeStructuredEditProviderExecutorProfileEnvelope(
          fixture.structured_edit_provider_executor_profile_envelope
        )
      )
    ).toEqual({
      executorProfile: normalizeStructuredEditProviderExecutorProfile(
        fixture.expected_executor_profile
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditProviderExecutorProfileEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-505 structured-edit provider executor registry fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutorRegistryFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_executor_registry')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            executorRegistry: normalizeStructuredEditProviderExecutorRegistry(
              entry.executor_registry
            )
          })
        )
      ).toEqual({
        executorRegistry: normalizeStructuredEditProviderExecutorRegistry(entry.executor_registry)
      });
    }
  });

  it('conforms to the slice-506 structured-edit provider executor registry transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutorRegistryEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_executor_registry_envelope')
    );
    const executorRegistry = normalizeStructuredEditProviderExecutorRegistry(
      fixture.structured_edit_provider_executor_registry
    );
    const expected = normalizeStructuredEditProviderExecutorRegistryEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderExecutorRegistryEnvelope(executorRegistry)).toEqual(expected);
    expect(importStructuredEditProviderExecutorRegistryEnvelope(expected)).toEqual({
      executorRegistry
    });
  });

  it('conforms to the slice-507 structured-edit provider executor registry transport rejection fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutorRegistryEnvelopeRejectionFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_executor_registry_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditProviderExecutorRegistryEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-508 structured-edit provider executor registry envelope application fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutorRegistryEnvelopeApplicationFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_executor_registry_envelope_application')
    );

    expect(
      importStructuredEditProviderExecutorRegistryEnvelope(
        normalizeStructuredEditProviderExecutorRegistryEnvelope(
          fixture.structured_edit_provider_executor_registry_envelope
        )
      )
    ).toEqual({
      executorRegistry: normalizeStructuredEditProviderExecutorRegistry(
        fixture.expected_executor_registry
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditProviderExecutorRegistryEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-509 structured-edit provider executor selection policy fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutorSelectionPolicyFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_executor_selection_policy')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            selectionPolicy: normalizeStructuredEditProviderExecutorSelectionPolicy(
              entry.selection_policy
            )
          })
        )
      ).toEqual({
        selectionPolicy: normalizeStructuredEditProviderExecutorSelectionPolicy(
          entry.selection_policy
        )
      });
    }
  });

  it('conforms to the slice-510 structured-edit provider executor selection policy transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutorSelectionPolicyEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_executor_selection_policy_envelope')
    );
    const selectionPolicy = normalizeStructuredEditProviderExecutorSelectionPolicy(
      fixture.structured_edit_provider_executor_selection_policy
    );
    const expected = normalizeStructuredEditProviderExecutorSelectionPolicyEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderExecutorSelectionPolicyEnvelope(selectionPolicy)).toEqual(
      expected
    );
    expect(importStructuredEditProviderExecutorSelectionPolicyEnvelope(expected)).toEqual({
      selectionPolicy
    });
  });

  it('conforms to the slice-511 structured-edit provider executor selection policy transport rejection fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderExecutorSelectionPolicyEnvelopeRejectionFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_executor_selection_policy_envelope_rejection'
        )
      );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutorSelectionPolicyEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-512 structured-edit provider executor selection policy envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderExecutorSelectionPolicyEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_executor_selection_policy_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderExecutorSelectionPolicyEnvelope(
        normalizeStructuredEditProviderExecutorSelectionPolicyEnvelope(
          fixture.structured_edit_provider_executor_selection_policy_envelope
        )
      )
    ).toEqual({
      selectionPolicy: normalizeStructuredEditProviderExecutorSelectionPolicy(
        fixture.expected_selection_policy
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutorSelectionPolicyEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-513 structured-edit provider executor resolution fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutorResolutionFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_executor_resolution')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            executorResolution: normalizeStructuredEditProviderExecutorResolution(
              entry.executor_resolution
            )
          })
        )
      ).toEqual({
        executorResolution: normalizeStructuredEditProviderExecutorResolution(
          entry.executor_resolution
        )
      });
    }
  });

  it('conforms to the slice-514 structured-edit provider executor resolution transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutorResolutionEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_executor_resolution_envelope')
    );
    const executorResolution = normalizeStructuredEditProviderExecutorResolution(
      fixture.structured_edit_provider_executor_resolution
    );
    const expected = normalizeStructuredEditProviderExecutorResolutionEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderExecutorResolutionEnvelope(executorResolution)).toEqual(expected);
    expect(importStructuredEditProviderExecutorResolutionEnvelope(expected)).toEqual({
      executorResolution
    });
  });

  it('conforms to the slice-515 structured-edit provider executor resolution transport rejection fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutorResolutionEnvelopeRejectionFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_executor_resolution_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutorResolutionEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-516 structured-edit provider executor resolution envelope application fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutorResolutionEnvelopeApplicationFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_executor_resolution_envelope_application')
    );

    expect(
      importStructuredEditProviderExecutorResolutionEnvelope(
        normalizeStructuredEditProviderExecutorResolutionEnvelope(
          fixture.structured_edit_provider_executor_resolution_envelope
        )
      )
    ).toEqual({
      executorResolution: normalizeStructuredEditProviderExecutorResolution(
        fixture.expected_executor_resolution
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutorResolutionEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-517 structured-edit provider execution plan fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionPlanFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_plan')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            executionPlan: normalizeStructuredEditProviderExecutionPlan(entry.execution_plan)
          })
        )
      ).toEqual({
        executionPlan: normalizeStructuredEditProviderExecutionPlan(entry.execution_plan)
      });
    }
  });

  it('conforms to the slice-525 structured-edit provider execution handoff fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionHandoffFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_handoff')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            executionHandoff: normalizeStructuredEditProviderExecutionHandoff(
              entry.execution_handoff
            )
          })
        )
      ).toEqual({
        executionHandoff: normalizeStructuredEditProviderExecutionHandoff(entry.execution_handoff)
      });
    }
  });

  it('conforms to the slice-526 structured-edit provider execution handoff transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionHandoffEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_handoff_envelope')
    );
    const executionHandoff = normalizeStructuredEditProviderExecutionHandoff(
      fixture.structured_edit_provider_execution_handoff
    );
    const expected = normalizeStructuredEditProviderExecutionHandoffEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderExecutionHandoffEnvelope(executionHandoff)).toEqual(expected);
    expect(importStructuredEditProviderExecutionHandoffEnvelope(expected)).toEqual({
      executionHandoff
    });
  });

  it('conforms to the slice-527 structured-edit provider execution handoff transport rejection fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionHandoffEnvelopeRejectionFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_handoff_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditProviderExecutionHandoffEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-528 structured-edit provider execution handoff envelope application fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionHandoffEnvelopeApplicationFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_handoff_envelope_application')
    );

    expect(
      importStructuredEditProviderExecutionHandoffEnvelope(
        normalizeStructuredEditProviderExecutionHandoffEnvelope(
          fixture.structured_edit_provider_execution_handoff_envelope
        )
      )
    ).toEqual({
      executionHandoff: normalizeStructuredEditProviderExecutionHandoff(
        fixture.expected_execution_handoff
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditProviderExecutionHandoffEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-533 structured-edit provider execution invocation fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionInvocationFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_invocation')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            executionInvocation: normalizeStructuredEditProviderExecutionInvocation(
              entry.execution_invocation
            )
          })
        )
      ).toEqual({
        executionInvocation: normalizeStructuredEditProviderExecutionInvocation(
          entry.execution_invocation
        )
      });
    }
  });

  it('conforms to the slice-534 structured-edit provider execution invocation transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionInvocationEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_invocation_envelope')
    );
    const executionInvocation = normalizeStructuredEditProviderExecutionInvocation(
      fixture.structured_edit_provider_execution_invocation
    );
    const expected = normalizeStructuredEditProviderExecutionInvocationEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderExecutionInvocationEnvelope(executionInvocation)).toEqual(
      expected
    );
    expect(importStructuredEditProviderExecutionInvocationEnvelope(expected)).toEqual({
      executionInvocation
    });
  });

  it('conforms to the slice-535 structured-edit provider execution invocation transport rejection fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionInvocationEnvelopeRejectionFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_invocation_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionInvocationEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-536 structured-edit provider execution invocation envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderExecutionInvocationEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_execution_invocation_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderExecutionInvocationEnvelope(
        normalizeStructuredEditProviderExecutionInvocationEnvelope(
          fixture.structured_edit_provider_execution_invocation_envelope
        )
      )
    ).toEqual({
      executionInvocation: normalizeStructuredEditProviderExecutionInvocation(
        fixture.expected_execution_invocation
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionInvocationEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-537 structured-edit provider batch execution invocation fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionInvocationFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_invocation')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            batchExecutionInvocation: normalizeStructuredEditProviderBatchExecutionInvocation(
              entry.batch_execution_invocation
            )
          })
        )
      ).toEqual({
        batchExecutionInvocation: normalizeStructuredEditProviderBatchExecutionInvocation(
          entry.batch_execution_invocation
        )
      });
    }
  });

  it('conforms to the slice-538 structured-edit provider batch execution invocation transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionInvocationEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_invocation_envelope')
    );
    const batchExecutionInvocation = normalizeStructuredEditProviderBatchExecutionInvocation(
      fixture.structured_edit_provider_batch_execution_invocation
    );
    const expected = normalizeStructuredEditProviderBatchExecutionInvocationEnvelope(
      fixture.expected_envelope
    );

    expect(
      structuredEditProviderBatchExecutionInvocationEnvelope(batchExecutionInvocation)
    ).toEqual(expected);
    expect(importStructuredEditProviderBatchExecutionInvocationEnvelope(expected)).toEqual({
      batchExecutionInvocation
    });
  });

  it('conforms to the slice-539 structured-edit provider batch execution invocation transport rejection fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionInvocationEnvelopeRejectionFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_invocation_envelope_rejection'
        )
      );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionInvocationEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-540 structured-edit provider batch execution invocation envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionInvocationEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_invocation_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderBatchExecutionInvocationEnvelope(
        normalizeStructuredEditProviderBatchExecutionInvocationEnvelope(
          fixture.structured_edit_provider_batch_execution_invocation_envelope
        )
      )
    ).toEqual({
      batchExecutionInvocation: normalizeStructuredEditProviderBatchExecutionInvocation(
        fixture.expected_batch_execution_invocation
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionInvocationEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-541 structured-edit provider execution run result fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionRunResultFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_run_result')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            executionRunResult: normalizeStructuredEditProviderExecutionRunResult(
              entry.execution_run_result
            )
          })
        )
      ).toEqual({
        executionRunResult: normalizeStructuredEditProviderExecutionRunResult(
          entry.execution_run_result
        )
      });
    }
  });

  it('conforms to the slice-542 structured-edit provider execution run result transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionRunResultEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_run_result_envelope')
    );
    const executionRunResult = normalizeStructuredEditProviderExecutionRunResult(
      fixture.structured_edit_provider_execution_run_result
    );
    const expected = normalizeStructuredEditProviderExecutionRunResultEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderExecutionRunResultEnvelope(executionRunResult)).toEqual(expected);
    expect(importStructuredEditProviderExecutionRunResultEnvelope(expected)).toEqual({
      executionRunResult
    });
  });

  it('conforms to the slice-543 structured-edit provider execution run result transport rejection fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionRunResultEnvelopeRejectionFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_run_result_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionRunResultEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-544 structured-edit provider execution run result envelope application fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionRunResultEnvelopeApplicationFixture>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_run_result_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderExecutionRunResultEnvelope(
        normalizeStructuredEditProviderExecutionRunResultEnvelope(
          fixture.structured_edit_provider_execution_run_result_envelope
        )
      )
    ).toEqual({
      executionRunResult: normalizeStructuredEditProviderExecutionRunResult(
        fixture.expected_execution_run_result
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionRunResultEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-545 structured-edit provider batch execution run result fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionRunResultFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_run_result')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            batchExecutionRunResult: normalizeStructuredEditProviderBatchExecutionRunResult(
              entry.batch_execution_run_result
            )
          })
        )
      ).toEqual({
        batchExecutionRunResult: normalizeStructuredEditProviderBatchExecutionRunResult(
          entry.batch_execution_run_result
        )
      });
    }
  });

  it('conforms to the slice-546 structured-edit provider batch execution run result transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionRunResultEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_run_result_envelope')
    );
    const batchExecutionRunResult = normalizeStructuredEditProviderBatchExecutionRunResult(
      fixture.structured_edit_provider_batch_execution_run_result
    );
    const expected = normalizeStructuredEditProviderBatchExecutionRunResultEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderBatchExecutionRunResultEnvelope(batchExecutionRunResult)).toEqual(
      expected
    );
    expect(importStructuredEditProviderBatchExecutionRunResultEnvelope(expected)).toEqual({
      batchExecutionRunResult
    });
  });

  it('conforms to the slice-547 structured-edit provider batch execution run result transport rejection fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionRunResultEnvelopeRejectionFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_run_result_envelope_rejection'
        )
      );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionRunResultEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-548 structured-edit provider batch execution run result envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionRunResultEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_run_result_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderBatchExecutionRunResultEnvelope(
        normalizeStructuredEditProviderBatchExecutionRunResultEnvelope(
          fixture.structured_edit_provider_batch_execution_run_result_envelope
        )
      )
    ).toEqual({
      batchExecutionRunResult: normalizeStructuredEditProviderBatchExecutionRunResult(
        fixture.expected_batch_execution_run_result
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionRunResultEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-549 structured-edit provider execution receipt fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionReceiptFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_receipt')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            executionReceipt: normalizeStructuredEditProviderExecutionReceipt(
              entry.execution_receipt
            )
          })
        )
      ).toEqual({
        executionReceipt: normalizeStructuredEditProviderExecutionReceipt(entry.execution_receipt)
      });
    }
  });

  it('conforms to the slice-550 structured-edit provider execution receipt transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionReceiptEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_receipt_envelope')
    );
    const executionReceipt = normalizeStructuredEditProviderExecutionReceipt(
      fixture.structured_edit_provider_execution_receipt
    );
    const expected = normalizeStructuredEditProviderExecutionReceiptEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderExecutionReceiptEnvelope(executionReceipt)).toEqual(expected);
    expect(importStructuredEditProviderExecutionReceiptEnvelope(expected)).toEqual({
      executionReceipt
    });
  });

  it('conforms to the slice-551 structured-edit provider execution receipt transport rejection fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionReceiptEnvelopeRejectionFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_receipt_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditProviderExecutionReceiptEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-552 structured-edit provider execution receipt envelope application fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionReceiptEnvelopeApplicationFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_receipt_envelope_application')
    );

    expect(
      importStructuredEditProviderExecutionReceiptEnvelope(
        normalizeStructuredEditProviderExecutionReceiptEnvelope(
          fixture.structured_edit_provider_execution_receipt_envelope
        )
      )
    ).toEqual({
      executionReceipt: normalizeStructuredEditProviderExecutionReceipt(
        fixture.expected_execution_receipt
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditProviderExecutionReceiptEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-553 structured-edit provider batch execution receipt fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionReceiptFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_receipt')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            batchExecutionReceipt: normalizeStructuredEditProviderBatchExecutionReceipt(
              entry.batch_execution_receipt
            )
          })
        )
      ).toEqual({
        batchExecutionReceipt: normalizeStructuredEditProviderBatchExecutionReceipt(
          entry.batch_execution_receipt
        )
      });
    }
  });

  it('conforms to the slice-554 structured-edit provider batch execution receipt transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionReceiptEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_receipt_envelope')
    );
    const batchExecutionReceipt = normalizeStructuredEditProviderBatchExecutionReceipt(
      fixture.structured_edit_provider_batch_execution_receipt
    );
    const expected = normalizeStructuredEditProviderBatchExecutionReceiptEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderBatchExecutionReceiptEnvelope(batchExecutionReceipt)).toEqual(
      expected
    );
    expect(importStructuredEditProviderBatchExecutionReceiptEnvelope(expected)).toEqual({
      batchExecutionReceipt
    });
  });

  it('conforms to the slice-555 structured-edit provider batch execution receipt transport rejection fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionReceiptEnvelopeRejectionFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_receipt_envelope_rejection'
        )
      );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-556 structured-edit provider batch execution receipt envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionReceiptEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_receipt_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderBatchExecutionReceiptEnvelope(
        normalizeStructuredEditProviderBatchExecutionReceiptEnvelope(
          fixture.structured_edit_provider_batch_execution_receipt_envelope
        )
      )
    ).toEqual({
      batchExecutionReceipt: normalizeStructuredEditProviderBatchExecutionReceipt(
        fixture.expected_batch_execution_receipt
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-557 structured-edit provider execution receipt replay request fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionReceiptReplayRequestFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_receipt_replay_request')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            receiptReplayRequest: normalizeStructuredEditProviderExecutionReceiptReplayRequest(
              entry.receipt_replay_request
            )
          })
        )
      ).toEqual({
        receiptReplayRequest: normalizeStructuredEditProviderExecutionReceiptReplayRequest(
          entry.receipt_replay_request
        )
      });
    }
  });

  it('conforms to the slice-558 structured-edit provider execution receipt replay request transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionReceiptReplayRequestEnvelopeFixture>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_request_envelope'
      )
    );
    const receiptReplayRequest = normalizeStructuredEditProviderExecutionReceiptReplayRequest(
      fixture.structured_edit_provider_execution_receipt_replay_request
    );
    const expected = normalizeStructuredEditProviderExecutionReceiptReplayRequestEnvelope(
      fixture.expected_envelope
    );

    expect(
      structuredEditProviderExecutionReceiptReplayRequestEnvelope(receiptReplayRequest)
    ).toEqual(expected);
    expect(importStructuredEditProviderExecutionReceiptReplayRequestEnvelope(expected)).toEqual({
      receiptReplayRequest
    });
  });

  it('conforms to the slice-559 structured-edit provider execution receipt replay request transport rejection fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderExecutionReceiptReplayRequestEnvelopeRejectionFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_execution_receipt_replay_request_envelope_rejection'
        )
      );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayRequestEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-560 structured-edit provider execution receipt replay request envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderExecutionReceiptReplayRequestEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_execution_receipt_replay_request_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderExecutionReceiptReplayRequestEnvelope(
        normalizeStructuredEditProviderExecutionReceiptReplayRequestEnvelope(
          fixture.structured_edit_provider_execution_receipt_replay_request_envelope
        )
      )
    ).toEqual({
      receiptReplayRequest: normalizeStructuredEditProviderExecutionReceiptReplayRequest(
        fixture.expected_receipt_replay_request
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayRequestEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-561 structured-edit provider batch execution receipt replay request fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionReceiptReplayRequestFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_receipt_replay_request')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            batchReceiptReplayRequest:
              normalizeStructuredEditProviderBatchExecutionReceiptReplayRequest(
                entry.batch_receipt_replay_request
              )
          })
        )
      ).toEqual({
        batchReceiptReplayRequest:
          normalizeStructuredEditProviderBatchExecutionReceiptReplayRequest(
            entry.batch_receipt_replay_request
          )
      });
    }
  });

  it('conforms to the slice-562 structured-edit provider batch execution receipt replay request transport envelope fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionReceiptReplayRequestEnvelopeFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_receipt_replay_request_envelope'
        )
      );
    const batchReceiptReplayRequest =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayRequest(
        fixture.structured_edit_provider_batch_execution_receipt_replay_request
      );
    const expected = normalizeStructuredEditProviderBatchExecutionReceiptReplayRequestEnvelope(
      fixture.expected_envelope
    );

    expect(
      structuredEditProviderBatchExecutionReceiptReplayRequestEnvelope(batchReceiptReplayRequest)
    ).toEqual(expected);
    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayRequestEnvelope(expected)
    ).toEqual({
      batchReceiptReplayRequest
    });
  });

  it('conforms to the slice-563 structured-edit provider batch execution receipt replay request transport rejection fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionReceiptReplayRequestEnvelopeRejectionFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_receipt_replay_request_envelope_rejection'
        )
      );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayRequestEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-564 structured-edit provider batch execution receipt replay request envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionReceiptReplayRequestEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_receipt_replay_request_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayRequestEnvelope(
        normalizeStructuredEditProviderBatchExecutionReceiptReplayRequestEnvelope(
          fixture.structured_edit_provider_batch_execution_receipt_replay_request_envelope
        )
      )
    ).toEqual({
      batchReceiptReplayRequest: normalizeStructuredEditProviderBatchExecutionReceiptReplayRequest(
        fixture.expected_batch_receipt_replay_request
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayRequestEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-565 structured-edit provider execution receipt replay application fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionReceiptReplayApplicationFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_receipt_replay_application')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            receiptReplayApplication:
              normalizeStructuredEditProviderExecutionReceiptReplayApplication(
                entry.receipt_replay_application
              )
          })
        )
      ).toEqual({
        receiptReplayApplication: normalizeStructuredEditProviderExecutionReceiptReplayApplication(
          entry.receipt_replay_application
        )
      });
    }
  });

  it('conforms to the slice-566 structured-edit provider execution receipt replay application transport envelope fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderExecutionReceiptReplayApplicationEnvelopeFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_execution_receipt_replay_application_envelope'
        )
      );
    const receiptReplayApplication =
      normalizeStructuredEditProviderExecutionReceiptReplayApplication(
        fixture.structured_edit_provider_execution_receipt_replay_application
      );
    const expected = normalizeStructuredEditProviderExecutionReceiptReplayApplicationEnvelope(
      fixture.expected_envelope
    );

    expect(
      structuredEditProviderExecutionReceiptReplayApplicationEnvelope(receiptReplayApplication)
    ).toEqual(expected);
    expect(importStructuredEditProviderExecutionReceiptReplayApplicationEnvelope(expected)).toEqual(
      {
        receiptReplayApplication
      }
    );
  });

  it('conforms to the slice-567 structured-edit provider execution receipt replay application transport rejection fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderExecutionReceiptReplayApplicationEnvelopeRejectionFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_execution_receipt_replay_application_envelope_rejection'
        )
      );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayApplicationEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-568 structured-edit provider execution receipt replay application envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderExecutionReceiptReplayApplicationEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_execution_receipt_replay_application_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderExecutionReceiptReplayApplicationEnvelope(
        normalizeStructuredEditProviderExecutionReceiptReplayApplicationEnvelope(
          fixture.structured_edit_provider_execution_receipt_replay_application_envelope
        )
      )
    ).toEqual({
      receiptReplayApplication: normalizeStructuredEditProviderExecutionReceiptReplayApplication(
        fixture.expected_receipt_replay_application
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayApplicationEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-569 structured-edit provider batch execution receipt replay application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionReceiptReplayApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_receipt_replay_application'
        )
      );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            batchReceiptReplayApplication:
              normalizeStructuredEditProviderBatchExecutionReceiptReplayApplication(
                entry.batch_receipt_replay_application
              )
          })
        )
      ).toEqual({
        batchReceiptReplayApplication:
          normalizeStructuredEditProviderBatchExecutionReceiptReplayApplication(
            entry.batch_receipt_replay_application
          )
      });
    }
  });

  it('conforms to the slice-570 structured-edit provider batch execution receipt replay application transport envelope fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionReceiptReplayApplicationEnvelopeFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_receipt_replay_application_envelope'
        )
      );
    const batchReceiptReplayApplication =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayApplication(
        fixture.structured_edit_provider_batch_execution_receipt_replay_application
      );
    const expected = normalizeStructuredEditProviderBatchExecutionReceiptReplayApplicationEnvelope(
      fixture.expected_envelope
    );

    expect(
      structuredEditProviderBatchExecutionReceiptReplayApplicationEnvelope(
        batchReceiptReplayApplication
      )
    ).toEqual(expected);
    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayApplicationEnvelope(expected)
    ).toEqual({
      batchReceiptReplayApplication
    });
  });

  it('conforms to the slice-571 structured-edit provider batch execution receipt replay application transport rejection fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionReceiptReplayApplicationEnvelopeRejectionFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_receipt_replay_application_envelope_rejection'
        )
      );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayApplicationEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-572 structured-edit provider batch execution receipt replay application envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionReceiptReplayApplicationEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_receipt_replay_application_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayApplicationEnvelope(
        normalizeStructuredEditProviderBatchExecutionReceiptReplayApplicationEnvelope(
          fixture.structured_edit_provider_batch_execution_receipt_replay_application_envelope
        )
      )
    ).toEqual({
      batchReceiptReplayApplication:
        normalizeStructuredEditProviderBatchExecutionReceiptReplayApplication(
          fixture.expected_batch_receipt_replay_application
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayApplicationEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-573 structured-edit provider execution receipt replay session fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionReceiptReplaySessionFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_receipt_replay_session')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            receiptReplaySession: normalizeStructuredEditProviderExecutionReceiptReplaySession(
              entry.receipt_replay_session
            )
          })
        )
      ).toEqual({
        receiptReplaySession: normalizeStructuredEditProviderExecutionReceiptReplaySession(
          entry.receipt_replay_session
        )
      });
    }
  });

  it('conforms to the slice-574 structured-edit provider execution receipt replay session transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionReceiptReplaySessionEnvelopeFixture>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_session_envelope'
      )
    );
    const receiptReplaySession = normalizeStructuredEditProviderExecutionReceiptReplaySession(
      fixture.structured_edit_provider_execution_receipt_replay_session
    );
    const expected = normalizeStructuredEditProviderExecutionReceiptReplaySessionEnvelope(
      fixture.expected_envelope
    );

    expect(
      structuredEditProviderExecutionReceiptReplaySessionEnvelope(receiptReplaySession)
    ).toEqual(expected);
    expect(importStructuredEditProviderExecutionReceiptReplaySessionEnvelope(expected)).toEqual({
      receiptReplaySession
    });
  });

  it('conforms to the slice-575 structured-edit provider execution receipt replay session transport rejection fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderExecutionReceiptReplaySessionEnvelopeRejectionFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_execution_receipt_replay_session_envelope_rejection'
        )
      );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplaySessionEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-576 structured-edit provider execution receipt replay session envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderExecutionReceiptReplaySessionEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_execution_receipt_replay_session_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderExecutionReceiptReplaySessionEnvelope(
        normalizeStructuredEditProviderExecutionReceiptReplaySessionEnvelope(
          fixture.structured_edit_provider_execution_receipt_replay_session_envelope
        )
      )
    ).toEqual({
      receiptReplaySession: normalizeStructuredEditProviderExecutionReceiptReplaySession(
        fixture.expected_receipt_replay_session
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplaySessionEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-577 structured-edit provider batch execution receipt replay session fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionReceiptReplaySessionFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_receipt_replay_session')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            batchReceiptReplaySession:
              normalizeStructuredEditProviderBatchExecutionReceiptReplaySession(
                entry.batch_receipt_replay_session
              )
          })
        )
      ).toEqual({
        batchReceiptReplaySession:
          normalizeStructuredEditProviderBatchExecutionReceiptReplaySession(
            entry.batch_receipt_replay_session
          )
      });
    }
  });

  it('conforms to the slice-578 structured-edit provider batch execution receipt replay session transport envelope fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionReceiptReplaySessionEnvelopeFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_receipt_replay_session_envelope'
        )
      );
    const batchReceiptReplaySession =
      normalizeStructuredEditProviderBatchExecutionReceiptReplaySession(
        fixture.structured_edit_provider_batch_execution_receipt_replay_session
      );
    const expected = normalizeStructuredEditProviderBatchExecutionReceiptReplaySessionEnvelope(
      fixture.expected_envelope
    );

    expect(
      structuredEditProviderBatchExecutionReceiptReplaySessionEnvelope(batchReceiptReplaySession)
    ).toEqual(expected);
    expect(
      importStructuredEditProviderBatchExecutionReceiptReplaySessionEnvelope(expected)
    ).toEqual({
      batchReceiptReplaySession
    });
  });

  it('conforms to the slice-579 structured-edit provider batch execution receipt replay session transport rejection fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionReceiptReplaySessionEnvelopeRejectionFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_receipt_replay_session_envelope_rejection'
        )
      );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplaySessionEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-580 structured-edit provider batch execution receipt replay session envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionReceiptReplaySessionEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_receipt_replay_session_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderBatchExecutionReceiptReplaySessionEnvelope(
        normalizeStructuredEditProviderBatchExecutionReceiptReplaySessionEnvelope(
          fixture.structured_edit_provider_batch_execution_receipt_replay_session_envelope
        )
      )
    ).toEqual({
      batchReceiptReplaySession: normalizeStructuredEditProviderBatchExecutionReceiptReplaySession(
        fixture.expected_batch_receipt_replay_session
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplaySessionEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-581 structured-edit provider execution receipt replay workflow fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_receipt_replay_workflow')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            receiptReplayWorkflow: normalizeStructuredEditProviderExecutionReceiptReplayWorkflow(
              entry.receipt_replay_workflow
            )
          })
        )
      ).toEqual({
        receiptReplayWorkflow: normalizeStructuredEditProviderExecutionReceiptReplayWorkflow(
          entry.receipt_replay_workflow
        )
      });
    }
  });

  it('conforms to the slice-582 structured-edit provider execution receipt replay workflow transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_envelope'
      )
    );
    const receiptReplayWorkflow = normalizeStructuredEditProviderExecutionReceiptReplayWorkflow(
      fixture.structured_edit_provider_execution_receipt_replay_workflow
    );
    const expected = normalizeStructuredEditProviderExecutionReceiptReplayWorkflowEnvelope(
      fixture.expected_envelope
    );

    expect(
      structuredEditProviderExecutionReceiptReplayWorkflowEnvelope(receiptReplayWorkflow)
    ).toEqual(expected);
    expect(importStructuredEditProviderExecutionReceiptReplayWorkflowEnvelope(expected)).toEqual({
      receiptReplayWorkflow
    });
  });

  it('conforms to the slice-583 structured-edit provider execution receipt replay workflow transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-584 structured-edit provider execution receipt replay workflow envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowEnvelope(
        normalizeStructuredEditProviderExecutionReceiptReplayWorkflowEnvelope(
          fixture.structured_edit_provider_execution_receipt_replay_workflow_envelope
        )
      )
    ).toEqual({
      receiptReplayWorkflow: normalizeStructuredEditProviderExecutionReceiptReplayWorkflow(
        fixture.expected_receipt_replay_workflow
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-585 structured-edit provider batch execution receipt replay workflow fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_receipt_replay_workflow')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            batchReceiptReplayWorkflow:
              normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflow(
                entry.batch_receipt_replay_workflow
              )
          })
        )
      ).toEqual({
        batchReceiptReplayWorkflow:
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflow(
            entry.batch_receipt_replay_workflow
          )
      });
    }
  });

  it('conforms to the slice-586 structured-edit provider batch execution receipt replay workflow transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_envelope'
      )
    );
    const batchReceiptReplayWorkflow =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflow(
        fixture.structured_edit_provider_batch_execution_receipt_replay_workflow
      );
    const expected = normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowEnvelope(
      fixture.expected_envelope
    );

    expect(
      structuredEditProviderBatchExecutionReceiptReplayWorkflowEnvelope(batchReceiptReplayWorkflow)
    ).toEqual(expected);
    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowEnvelope(expected)
    ).toEqual({
      batchReceiptReplayWorkflow
    });
  });

  it('conforms to the slice-587 structured-edit provider batch execution receipt replay workflow transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-588 structured-edit provider batch execution receipt replay workflow envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowEnvelope(
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowEnvelope(
          fixture.structured_edit_provider_batch_execution_receipt_replay_workflow_envelope
        )
      )
    ).toEqual({
      batchReceiptReplayWorkflow:
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflow(
          fixture.expected_batch_receipt_replay_workflow
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-589 structured-edit provider execution receipt replay workflow result fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_receipt_replay_workflow_result')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            receiptReplayWorkflowResult:
              normalizeStructuredEditProviderExecutionReceiptReplayWorkflowResult(
                entry.receipt_replay_workflow_result
              )
          })
        )
      ).toEqual({
        receiptReplayWorkflowResult:
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowResult(
            entry.receipt_replay_workflow_result
          )
      });
    }
  });

  it('conforms to the slice-590 structured-edit provider execution receipt replay workflow result transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_result_envelope'
      )
    );
    const receiptReplayWorkflowResult =
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowResult(
        fixture.structured_edit_provider_execution_receipt_replay_workflow_result
      );
    const expected = normalizeStructuredEditProviderExecutionReceiptReplayWorkflowResultEnvelope(
      fixture.expected_envelope
    );

    expect(
      structuredEditProviderExecutionReceiptReplayWorkflowResultEnvelope(
        receiptReplayWorkflowResult
      )
    ).toEqual(expected);
    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowResultEnvelope(expected)
    ).toEqual({
      receiptReplayWorkflowResult
    });
  });

  it('conforms to the slice-591 structured-edit provider execution receipt replay workflow result transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_result_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowResultEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-592 structured-edit provider execution receipt replay workflow result envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_result_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowResultEnvelope(
        normalizeStructuredEditProviderExecutionReceiptReplayWorkflowResultEnvelope(
          fixture.structured_edit_provider_execution_receipt_replay_workflow_result_envelope
        )
      )
    ).toEqual({
      receiptReplayWorkflowResult:
        normalizeStructuredEditProviderExecutionReceiptReplayWorkflowResult(
          fixture.expected_receipt_replay_workflow_result
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowResultEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-593 structured-edit provider batch execution receipt replay workflow result fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_result'
      )
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            batchReceiptReplayWorkflowResult:
              normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowResult(
                entry.batch_receipt_replay_workflow_result
              )
          })
        )
      ).toEqual({
        batchReceiptReplayWorkflowResult:
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowResult(
            entry.batch_receipt_replay_workflow_result
          )
      });
    }
  });

  it('conforms to the slice-597 structured-edit provider execution receipt replay workflow review request fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_review_request'
      )
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            receiptReplayWorkflowReviewRequest:
              normalizeStructuredEditProviderExecutionReceiptReplayWorkflowReviewRequest(
                entry.receipt_replay_workflow_review_request
              )
          })
        )
      ).toEqual({
        receiptReplayWorkflowReviewRequest:
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowReviewRequest(
            entry.receipt_replay_workflow_review_request
          )
      });
    }
  });

  it('conforms to the slice-605 structured-edit provider execution receipt replay workflow apply request fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_request'
      )
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            receiptReplayWorkflowApplyRequest:
              normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyRequest(
                entry.receipt_replay_workflow_apply_request
              )
          })
        )
      ).toEqual({
        receiptReplayWorkflowApplyRequest:
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyRequest(
            entry.receipt_replay_workflow_apply_request
          )
      });
    }
  });

  it('conforms to the slice-613 structured-edit provider execution receipt replay workflow apply session fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_session'
      )
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            receiptReplayWorkflowApplySession:
              normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplySession(
                entry.receipt_replay_workflow_apply_session
              )
          })
        )
      ).toEqual({
        receiptReplayWorkflowApplySession:
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplySession(
            entry.receipt_replay_workflow_apply_session
          )
      });
    }
  });

  it('conforms to the slice-621 structured-edit provider execution receipt replay workflow apply result fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_result'
      )
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            receiptReplayWorkflowApplyResult:
              normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyResult(
                entry.receipt_replay_workflow_apply_result
              )
          })
        )
      ).toEqual({
        receiptReplayWorkflowApplyResult:
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyResult(
            entry.receipt_replay_workflow_apply_result
          )
      });
    }
  });

  it('conforms to the slice-622 structured-edit provider execution receipt replay workflow apply result transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_result_envelope'
      )
    );

    const applyResult = normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyResult(
      fixture.structured_edit_provider_execution_receipt_replay_workflow_apply_result
    );
    const expected =
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyResultEnvelope(
        fixture.expected_envelope
      );

    expect(
      structuredEditProviderExecutionReceiptReplayWorkflowApplyResultEnvelope(applyResult)
    ).toEqual(expected);
    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowApplyResultEnvelope(expected)
    ).toEqual({ receiptReplayWorkflowApplyResult: applyResult });
  });

  it('conforms to the slice-623 structured-edit provider execution receipt replay workflow apply result transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_result_envelope_rejection'
      )
    );

    for (const testCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowApplyResultEnvelope(
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyResultEnvelope(
            testCase.envelope
          )
        )
      ).toEqual({ error: testCase.expected_error });
    }
  });

  it('conforms to the slice-624 structured-edit provider execution receipt replay workflow apply result envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_result_envelope_application'
      )
    );

    const envelope =
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyResultEnvelope(
        fixture.structured_edit_provider_execution_receipt_replay_workflow_apply_result_envelope
      );
    const expected = normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyResult(
      fixture.expected_receipt_replay_workflow_apply_result
    );

    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowApplyResultEnvelope(envelope)
    ).toEqual({ receiptReplayWorkflowApplyResult: expected });

    for (const testCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowApplyResultEnvelope(
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyResultEnvelope(
            testCase.envelope
          )
        )
      ).toEqual({ error: testCase.expected_error });
    }
  });

  it('conforms to the slice-614 structured-edit provider execution receipt replay workflow apply session transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_session_envelope'
      )
    );

    const applySession = normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplySession(
      fixture.structured_edit_provider_execution_receipt_replay_workflow_apply_session
    );
    const expected =
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplySessionEnvelope(
        fixture.expected_envelope
      );

    expect(
      structuredEditProviderExecutionReceiptReplayWorkflowApplySessionEnvelope(applySession)
    ).toEqual(expected);
    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowApplySessionEnvelope(expected)
    ).toEqual({
      receiptReplayWorkflowApplySession: applySession
    });
  });

  it('conforms to the slice-615 structured-edit provider execution receipt replay workflow apply session transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_session_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowApplySessionEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-616 structured-edit provider execution receipt replay workflow apply session envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_session_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowApplySessionEnvelope(
        normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplySessionEnvelope(
          fixture.structured_edit_provider_execution_receipt_replay_workflow_apply_session_envelope
        )
      )
    ).toEqual({
      receiptReplayWorkflowApplySession:
        normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplySession(
          fixture.expected_receipt_replay_workflow_apply_session
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowApplySessionEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-606 structured-edit provider execution receipt replay workflow apply request transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_request_envelope'
      )
    );

    const applyRequest = normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyRequest(
      fixture.structured_edit_provider_execution_receipt_replay_workflow_apply_request
    );
    const expected =
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyRequestEnvelope(
        fixture.expected_envelope
      );

    expect(
      structuredEditProviderExecutionReceiptReplayWorkflowApplyRequestEnvelope(applyRequest)
    ).toEqual(expected);
    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowApplyRequestEnvelope(expected)
    ).toEqual({
      receiptReplayWorkflowApplyRequest: applyRequest
    });
  });

  it('conforms to the slice-607 structured-edit provider execution receipt replay workflow apply request transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_request_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowApplyRequestEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-608 structured-edit provider execution receipt replay workflow apply request envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_request_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowApplyRequestEnvelope(
        normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyRequestEnvelope(
          fixture.structured_edit_provider_execution_receipt_replay_workflow_apply_request_envelope
        )
      )
    ).toEqual({
      receiptReplayWorkflowApplyRequest:
        normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyRequest(
          fixture.expected_receipt_replay_workflow_apply_request
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowApplyRequestEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-609 structured-edit provider batch execution receipt replay workflow apply request fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_request'
      )
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            batchReceiptReplayWorkflowApplyRequest:
              normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyRequest(
                entry.batch_receipt_replay_workflow_apply_request
              )
          })
        )
      ).toEqual({
        batchReceiptReplayWorkflowApplyRequest:
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyRequest(
            entry.batch_receipt_replay_workflow_apply_request
          )
      });
    }
  });

  it('conforms to the slice-610 structured-edit provider batch execution receipt replay workflow apply request transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_request_envelope'
      )
    );

    const applyRequest =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyRequest(
        fixture.structured_edit_provider_batch_execution_receipt_replay_workflow_apply_request
      );
    const expected =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyRequestEnvelope(
        fixture.expected_envelope
      );

    expect(
      structuredEditProviderBatchExecutionReceiptReplayWorkflowApplyRequestEnvelope(applyRequest)
    ).toEqual(expected);
    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyRequestEnvelope(expected)
    ).toEqual({
      batchReceiptReplayWorkflowApplyRequest: applyRequest
    });
  });

  it('conforms to the slice-611 structured-edit provider batch execution receipt replay workflow apply request transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_request_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyRequestEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-612 structured-edit provider batch execution receipt replay workflow apply request envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_request_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyRequestEnvelope(
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyRequestEnvelope(
          fixture.structured_edit_provider_batch_execution_receipt_replay_workflow_apply_request_envelope
        )
      )
    ).toEqual({
      batchReceiptReplayWorkflowApplyRequest:
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyRequest(
          fixture.expected_batch_receipt_replay_workflow_apply_request
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyRequestEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-617 structured-edit provider batch execution receipt replay workflow apply session fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_session'
      )
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            batchReceiptReplayWorkflowApplySession:
              normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplySession(
                entry.batch_receipt_replay_workflow_apply_session
              )
          })
        )
      ).toEqual({
        batchReceiptReplayWorkflowApplySession:
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplySession(
            entry.batch_receipt_replay_workflow_apply_session
          )
      });
    }
  });

  it('conforms to the slice-618 structured-edit provider batch execution receipt replay workflow apply session transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_session_envelope'
      )
    );

    const applySession =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplySession(
        fixture.structured_edit_provider_batch_execution_receipt_replay_workflow_apply_session
      );
    const expected =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplySessionEnvelope(
        fixture.expected_envelope
      );

    expect(
      structuredEditProviderBatchExecutionReceiptReplayWorkflowApplySessionEnvelope(applySession)
    ).toEqual(expected);
    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplySessionEnvelope(expected)
    ).toEqual({
      batchReceiptReplayWorkflowApplySession: applySession
    });
  });

  it('conforms to the slice-619 structured-edit provider batch execution receipt replay workflow apply session transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_session_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplySessionEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-620 structured-edit provider batch execution receipt replay workflow apply session envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_session_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplySessionEnvelope(
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplySessionEnvelope(
          fixture.structured_edit_provider_batch_execution_receipt_replay_workflow_apply_session_envelope
        )
      )
    ).toEqual({
      batchReceiptReplayWorkflowApplySession:
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplySession(
          fixture.expected_batch_receipt_replay_workflow_apply_session
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplySessionEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-625 structured-edit provider batch execution receipt replay workflow apply result fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_result'
      )
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            batchReceiptReplayWorkflowApplyResult:
              normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResult(
                entry.batch_receipt_replay_workflow_apply_result
              )
          })
        )
      ).toEqual({
        batchReceiptReplayWorkflowApplyResult:
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResult(
            entry.batch_receipt_replay_workflow_apply_result
          )
      });
    }
  });

  it('conforms to the slice-626 structured-edit provider batch execution receipt replay workflow apply result transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_result_envelope'
      )
    );
    const batchApplyResult =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResult(
        fixture.structured_edit_provider_batch_execution_receipt_replay_workflow_apply_result
      );
    const expected =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResultEnvelope(
        fixture.expected_envelope
      );

    expect(
      structuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResultEnvelope(batchApplyResult)
    ).toEqual(expected);
    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResultEnvelope(expected)
    ).toEqual({
      batchReceiptReplayWorkflowApplyResult: batchApplyResult
    });
  });

  it('conforms to the slice-627 structured-edit provider batch execution receipt replay workflow apply result transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_result_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResultEnvelope(
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResultEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-628 structured-edit provider batch execution receipt replay workflow apply result envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_result_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResultEnvelope(
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResultEnvelope(
          fixture.structured_edit_provider_batch_execution_receipt_replay_workflow_apply_result_envelope
        )
      )
    ).toEqual({
      batchReceiptReplayWorkflowApplyResult:
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResult(
          fixture.expected_batch_receipt_replay_workflow_apply_result
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResultEnvelope(
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyResultEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-629 structured-edit provider execution receipt replay workflow apply decision fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision'
      )
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            receiptReplayWorkflowApplyDecision:
              normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecision(
                entry.receipt_replay_workflow_apply_decision
              )
          })
        )
      ).toEqual({
        receiptReplayWorkflowApplyDecision:
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecision(
            entry.receipt_replay_workflow_apply_decision
          )
      });
    }
  });

  it('conforms to the slice-637 structured-edit provider execution receipt replay workflow apply decision outcome fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision_outcome'
      )
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            receiptReplayWorkflowApplyDecisionOutcome:
              normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcome(
                entry.receipt_replay_workflow_apply_decision_outcome
              )
          })
        )
      ).toEqual({
        receiptReplayWorkflowApplyDecisionOutcome:
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcome(
            entry.receipt_replay_workflow_apply_decision_outcome
          )
      });
    }
  });

  it('conforms to the slice-645 structured-edit provider execution receipt replay workflow apply decision settlement fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision_settlement'
      )
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            receiptReplayWorkflowApplyDecisionSettlement:
              normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlement(
                entry.receipt_replay_workflow_apply_decision_settlement
              )
          })
        )
      ).toEqual({
        receiptReplayWorkflowApplyDecisionSettlement:
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlement(
            entry.receipt_replay_workflow_apply_decision_settlement
          )
      });
    }
  });

  it('conforms to the slice-653 structured-edit provider execution receipt replay workflow apply decision confirmation fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision_confirmation'
      )
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            receiptReplayWorkflowApplyDecisionConfirmation:
              normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmation(
                entry.receipt_replay_workflow_apply_decision_confirmation
              )
          })
        )
      ).toEqual({
        receiptReplayWorkflowApplyDecisionConfirmation:
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmation(
            entry.receipt_replay_workflow_apply_decision_confirmation
          )
      });
    }
  });

  it('conforms to the slice-654 structured-edit provider execution receipt replay workflow apply decision confirmation transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision_confirmation_envelope'
      )
    );

    const confirmation =
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmation(
        fixture.structured_edit_provider_execution_receipt_replay_workflow_apply_decision_confirmation
      );
    const expected =
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope(
        fixture.expected_envelope
      );

    expect(
      structuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope(
        confirmation
      )
    ).toEqual(expected);
    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope(
        expected
      )
    ).toEqual({
      receiptReplayWorkflowApplyDecisionConfirmation: confirmation
    });
  });

  it('conforms to the slice-655 structured-edit provider execution receipt replay workflow apply decision confirmation transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision_confirmation_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope(
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-656 structured-edit provider execution receipt replay workflow apply decision confirmation envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision_confirmation_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope(
        normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope(
          fixture.structured_edit_provider_execution_receipt_replay_workflow_apply_decision_confirmation_envelope
        )
      )
    ).toEqual({
      receiptReplayWorkflowApplyDecisionConfirmation:
        normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmation(
          fixture.expected_receipt_replay_workflow_apply_decision_confirmation
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope(
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-646 structured-edit provider execution receipt replay workflow apply decision settlement transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision_settlement_envelope'
      )
    );

    const applyDecisionSettlement =
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlement(
        fixture.structured_edit_provider_execution_receipt_replay_workflow_apply_decision_settlement
      );
    const expected =
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope(
        fixture.expected_envelope
      );

    expect(
      structuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope(
        applyDecisionSettlement
      )
    ).toEqual(expected);
    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope(
        expected
      )
    ).toEqual({
      receiptReplayWorkflowApplyDecisionSettlement: applyDecisionSettlement
    });
  });

  it('conforms to the slice-647 structured-edit provider execution receipt replay workflow apply decision settlement transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision_settlement_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope(
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-648 structured-edit provider execution receipt replay workflow apply decision settlement envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision_settlement_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope(
        normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope(
          fixture.structured_edit_provider_execution_receipt_replay_workflow_apply_decision_settlement_envelope
        )
      )
    ).toEqual({
      receiptReplayWorkflowApplyDecisionSettlement:
        normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlement(
          fixture.expected_receipt_replay_workflow_apply_decision_settlement
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope(
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-638 structured-edit provider execution receipt replay workflow apply decision outcome transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision_outcome_envelope'
      )
    );

    const applyDecisionOutcome =
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcome(
        fixture.structured_edit_provider_execution_receipt_replay_workflow_apply_decision_outcome
      );
    const expected =
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope(
        fixture.expected_envelope
      );

    expect(
      structuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope(
        applyDecisionOutcome
      )
    ).toEqual(expected);
    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope(
        expected
      )
    ).toEqual({
      receiptReplayWorkflowApplyDecisionOutcome: applyDecisionOutcome
    });
  });

  it('conforms to the slice-639 structured-edit provider execution receipt replay workflow apply decision outcome transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision_outcome_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope(
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-640 structured-edit provider execution receipt replay workflow apply decision outcome envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision_outcome_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope(
        normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope(
          fixture.structured_edit_provider_execution_receipt_replay_workflow_apply_decision_outcome_envelope
        )
      )
    ).toEqual({
      receiptReplayWorkflowApplyDecisionOutcome:
        normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcome(
          fixture.expected_receipt_replay_workflow_apply_decision_outcome
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope(
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-630 structured-edit provider execution receipt replay workflow apply decision transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision_envelope'
      )
    );

    const applyDecision =
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecision(
        fixture.structured_edit_provider_execution_receipt_replay_workflow_apply_decision
      );
    const expected =
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionEnvelope(
        fixture.expected_envelope
      );

    expect(
      structuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionEnvelope(applyDecision)
    ).toEqual(expected);
    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionEnvelope(expected)
    ).toEqual({ receiptReplayWorkflowApplyDecision: applyDecision });
  });

  it('conforms to the slice-631 structured-edit provider execution receipt replay workflow apply decision transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionEnvelope(
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-632 structured-edit provider execution receipt replay workflow apply decision envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionEnvelope(
        normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionEnvelope(
          fixture.structured_edit_provider_execution_receipt_replay_workflow_apply_decision_envelope
        )
      )
    ).toEqual({
      receiptReplayWorkflowApplyDecision:
        normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecision(
          fixture.expected_receipt_replay_workflow_apply_decision
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionEnvelope(
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-633 structured-edit provider batch execution receipt replay workflow apply decision fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision'
      )
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            batchReceiptReplayWorkflowApplyDecision:
              normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecision(
                entry.batch_receipt_replay_workflow_apply_decision
              )
          })
        )
      ).toEqual({
        batchReceiptReplayWorkflowApplyDecision:
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecision(
            entry.batch_receipt_replay_workflow_apply_decision
          )
      });
    }
  });

  it('conforms to the slice-634 structured-edit provider batch execution receipt replay workflow apply decision transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_envelope'
      )
    );

    const batchApplyDecision =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecision(
        fixture.structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision
      );
    const expected =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionEnvelope(
        fixture.expected_envelope
      );

    expect(
      structuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionEnvelope(
        batchApplyDecision
      )
    ).toEqual(expected);
    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionEnvelope(expected)
    ).toEqual({ batchReceiptReplayWorkflowApplyDecision: batchApplyDecision });
  });

  it('conforms to the slice-635 structured-edit provider batch execution receipt replay workflow apply decision transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionEnvelope(
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-636 structured-edit provider batch execution receipt replay workflow apply decision envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionEnvelope(
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionEnvelope(
          fixture.structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_envelope
        )
      )
    ).toEqual({
      batchReceiptReplayWorkflowApplyDecision:
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecision(
          fixture.expected_batch_receipt_replay_workflow_apply_decision
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionEnvelope(
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-641 structured-edit provider batch execution receipt replay workflow apply decision outcome fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_outcome'
      )
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            batchReceiptReplayWorkflowApplyDecisionOutcome:
              normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcome(
                entry.batch_receipt_replay_workflow_apply_decision_outcome
              )
          })
        )
      ).toEqual({
        batchReceiptReplayWorkflowApplyDecisionOutcome:
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcome(
            entry.batch_receipt_replay_workflow_apply_decision_outcome
          )
      });
    }
  });

  it('conforms to the slice-642 structured-edit provider batch execution receipt replay workflow apply decision outcome transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_outcome_envelope'
      )
    );

    const batchApplyDecisionOutcome =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcome(
        fixture.structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_outcome
      );
    const expected =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope(
        fixture.expected_envelope
      );

    expect(
      structuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope(
        batchApplyDecisionOutcome
      )
    ).toEqual(expected);
    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope(
        expected
      )
    ).toEqual({
      batchReceiptReplayWorkflowApplyDecisionOutcome: batchApplyDecisionOutcome
    });
  });

  it('conforms to the slice-643 structured-edit provider batch execution receipt replay workflow apply decision outcome transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_outcome_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope(
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-644 structured-edit provider batch execution receipt replay workflow apply decision outcome envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_outcome_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope(
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope(
          fixture.structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_outcome_envelope
        )
      )
    ).toEqual({
      batchReceiptReplayWorkflowApplyDecisionOutcome:
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcome(
          fixture.expected_batch_receipt_replay_workflow_apply_decision_outcome
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope(
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionOutcomeEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-649 structured-edit provider batch execution receipt replay workflow apply decision settlement fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_settlement'
      )
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            batchReceiptReplayWorkflowApplyDecisionSettlement:
              normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlement(
                entry.batch_receipt_replay_workflow_apply_decision_settlement
              )
          })
        )
      ).toEqual({
        batchReceiptReplayWorkflowApplyDecisionSettlement:
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlement(
            entry.batch_receipt_replay_workflow_apply_decision_settlement
          )
      });
    }
  });

  it('conforms to the slice-650 structured-edit provider batch execution receipt replay workflow apply decision settlement transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_settlement_envelope'
      )
    );

    const batchApplyDecisionSettlement =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlement(
        fixture.structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_settlement
      );
    const expected =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope(
        fixture.expected_envelope
      );

    expect(
      structuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope(
        batchApplyDecisionSettlement
      )
    ).toEqual(expected);
    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope(
        expected
      )
    ).toEqual({
      batchReceiptReplayWorkflowApplyDecisionSettlement: batchApplyDecisionSettlement
    });
  });

  it('conforms to the slice-651 structured-edit provider batch execution receipt replay workflow apply decision settlement transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_settlement_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope(
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-652 structured-edit provider batch execution receipt replay workflow apply decision settlement envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_settlement_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope(
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope(
          fixture.structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_settlement_envelope
        )
      )
    ).toEqual({
      batchReceiptReplayWorkflowApplyDecisionSettlement:
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlement(
          fixture.expected_batch_receipt_replay_workflow_apply_decision_settlement
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope(
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionSettlementEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-657 structured-edit provider batch execution receipt replay workflow apply decision confirmation fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_confirmation'
      )
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            batchReceiptReplayWorkflowApplyDecisionConfirmation:
              normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmation(
                entry.batch_receipt_replay_workflow_apply_decision_confirmation
              )
          })
        )
      ).toEqual({
        batchReceiptReplayWorkflowApplyDecisionConfirmation:
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmation(
            entry.batch_receipt_replay_workflow_apply_decision_confirmation
          )
      });
    }
  });

  it('conforms to the slice-658 structured-edit provider batch execution receipt replay workflow apply decision confirmation transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_confirmation_envelope'
      )
    );

    const batchApplyDecisionConfirmation =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmation(
        fixture.batch_receipt_replay_workflow_apply_decision_confirmation
      );
    const expected =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope(
        fixture.expected_envelope
      );

    expect(
      structuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope(
        batchApplyDecisionConfirmation
      )
    ).toEqual(expected);
    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope(
        expected
      )
    ).toEqual({
      batchReceiptReplayWorkflowApplyDecisionConfirmation: batchApplyDecisionConfirmation
    });
  });

  it('conforms to the slice-659 structured-edit provider batch execution receipt replay workflow apply decision confirmation transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_confirmation_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope(
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-660 structured-edit provider batch execution receipt replay workflow apply decision confirmation envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_confirmation_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope(
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope(
          fixture.batch_receipt_replay_workflow_apply_decision_confirmation_envelope
        )
      )
    ).toEqual({
      batchReceiptReplayWorkflowApplyDecisionConfirmation:
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmation(
          fixture.expected_batch_receipt_replay_workflow_apply_decision_confirmation
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope(
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionConfirmationEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-661 structured-edit provider execution receipt replay workflow apply decision closure report fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision_closure_report'
      )
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            receiptReplayWorkflowApplyDecisionClosureReport:
              normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReport(
                entry.receipt_replay_workflow_apply_decision_closure_report
              )
          })
        )
      ).toEqual({
        receiptReplayWorkflowApplyDecisionClosureReport:
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReport(
            entry.receipt_replay_workflow_apply_decision_closure_report
          )
      });
    }
  });

  it('conforms to the slice-669 structured-edit provider execution receipt replay workflow apply decision audit record fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision_audit_record'
      )
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            receiptReplayWorkflowApplyDecisionAuditRecord:
              normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionAuditRecord(
                entry.receipt_replay_workflow_apply_decision_audit_record
              )
          })
        )
      ).toEqual({
        receiptReplayWorkflowApplyDecisionAuditRecord:
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionAuditRecord(
            entry.receipt_replay_workflow_apply_decision_audit_record
          )
      });
    }
  });

  it('conforms to the slice-662 structured-edit provider execution receipt replay workflow apply decision closure report transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision_closure_report_envelope'
      )
    );

    const closureReport =
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReport(
        fixture.structured_edit_provider_execution_receipt_replay_workflow_apply_decision_closure_report
      );
    const expected =
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope(
        fixture.expected_envelope
      );

    expect(
      structuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope(
        closureReport
      )
    ).toEqual(expected);
    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope(
        expected
      )
    ).toEqual({
      receiptReplayWorkflowApplyDecisionClosureReport: closureReport
    });
  });

  it('conforms to the slice-663 structured-edit provider execution receipt replay workflow apply decision closure report transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision_closure_report_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope(
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-664 structured-edit provider execution receipt replay workflow apply decision closure report envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_apply_decision_closure_report_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope(
        normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope(
          fixture.structured_edit_provider_execution_receipt_replay_workflow_apply_decision_closure_report_envelope
        )
      )
    ).toEqual({
      receiptReplayWorkflowApplyDecisionClosureReport:
        normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReport(
          fixture.expected_receipt_replay_workflow_apply_decision_closure_report
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope(
          normalizeStructuredEditProviderExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-665 structured-edit provider batch execution receipt replay workflow apply decision closure report fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_closure_report'
      )
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            batchReceiptReplayWorkflowApplyDecisionClosureReport:
              normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReport(
                entry.batch_receipt_replay_workflow_apply_decision_closure_report
              )
          })
        )
      ).toEqual({
        batchReceiptReplayWorkflowApplyDecisionClosureReport:
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReport(
            entry.batch_receipt_replay_workflow_apply_decision_closure_report
          )
      });
    }
  });

  it('conforms to the slice-666 structured-edit provider batch execution receipt replay workflow apply decision closure report transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_closure_report_envelope'
      )
    );

    const closureReport =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReport(
        fixture.batch_receipt_replay_workflow_apply_decision_closure_report
      );
    const expected =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope(
        fixture.expected_envelope
      );

    expect(
      structuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope(
        closureReport
      )
    ).toEqual(expected);
    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope(
        expected
      )
    ).toEqual({
      batchReceiptReplayWorkflowApplyDecisionClosureReport: closureReport
    });
  });

  it('conforms to the slice-667 structured-edit provider batch execution receipt replay workflow apply decision closure report transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_closure_report_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope(
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-668 structured-edit provider batch execution receipt replay workflow apply decision closure report envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_apply_decision_closure_report_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope(
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope(
          fixture.batch_receipt_replay_workflow_apply_decision_closure_report_envelope
        )
      )
    ).toEqual({
      batchReceiptReplayWorkflowApplyDecisionClosureReport:
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReport(
          fixture.expected_batch_receipt_replay_workflow_apply_decision_closure_report
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope(
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowApplyDecisionClosureReportEnvelope(
            rejectionCase.envelope
          )
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-598 structured-edit provider execution receipt replay workflow review request transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_review_request_envelope'
      )
    );
    const reviewRequest =
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowReviewRequest(
        fixture.structured_edit_provider_execution_receipt_replay_workflow_review_request
      );
    const expected =
      normalizeStructuredEditProviderExecutionReceiptReplayWorkflowReviewRequestEnvelope(
        fixture.expected_envelope
      );

    expect(
      structuredEditProviderExecutionReceiptReplayWorkflowReviewRequestEnvelope(reviewRequest)
    ).toEqual(expected);
    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowReviewRequestEnvelope(expected)
    ).toEqual({
      receiptReplayWorkflowReviewRequest: reviewRequest
    });
  });

  it('conforms to the slice-599 structured-edit provider execution receipt replay workflow review request transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_review_request_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowReviewRequestEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-600 structured-edit provider execution receipt replay workflow review request envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_execution_receipt_replay_workflow_review_request_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderExecutionReceiptReplayWorkflowReviewRequestEnvelope(
        normalizeStructuredEditProviderExecutionReceiptReplayWorkflowReviewRequestEnvelope(
          fixture.structured_edit_provider_execution_receipt_replay_workflow_review_request_envelope
        )
      )
    ).toEqual({
      receiptReplayWorkflowReviewRequest:
        normalizeStructuredEditProviderExecutionReceiptReplayWorkflowReviewRequest(
          fixture.expected_receipt_replay_workflow_review_request
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionReceiptReplayWorkflowReviewRequestEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-601 structured-edit provider batch execution receipt replay workflow review request fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_review_request'
      )
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            batchReceiptReplayWorkflowReviewRequest:
              normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowReviewRequest(
                entry.batch_receipt_replay_workflow_review_request
              )
          })
        )
      ).toEqual({
        batchReceiptReplayWorkflowReviewRequest:
          normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowReviewRequest(
            entry.batch_receipt_replay_workflow_review_request
          )
      });
    }
  });

  it('conforms to the slice-602 structured-edit provider batch execution receipt replay workflow review request transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_review_request_envelope'
      )
    );
    const batchReviewRequest =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowReviewRequest(
        fixture.structured_edit_provider_batch_execution_receipt_replay_workflow_review_request
      );
    const expected =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowReviewRequestEnvelope(
        fixture.expected_envelope
      );

    expect(
      structuredEditProviderBatchExecutionReceiptReplayWorkflowReviewRequestEnvelope(
        batchReviewRequest
      )
    ).toEqual(expected);
    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowReviewRequestEnvelope(expected)
    ).toEqual({
      batchReceiptReplayWorkflowReviewRequest: batchReviewRequest
    });
  });

  it('conforms to the slice-603 structured-edit provider batch execution receipt replay workflow review request transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_review_request_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowReviewRequestEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-604 structured-edit provider batch execution receipt replay workflow review request envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_review_request_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowReviewRequestEnvelope(
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowReviewRequestEnvelope(
          fixture.structured_edit_provider_batch_execution_receipt_replay_workflow_review_request_envelope
        )
      )
    ).toEqual({
      batchReceiptReplayWorkflowReviewRequest:
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowReviewRequest(
          fixture.expected_batch_receipt_replay_workflow_review_request
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowReviewRequestEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-594 structured-edit provider batch execution receipt replay workflow result transport envelope fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_result_envelope'
      )
    );
    const batchReceiptReplayWorkflowResult =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowResult(
        fixture.structured_edit_provider_batch_execution_receipt_replay_workflow_result
      );
    const expected =
      normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowResultEnvelope(
        fixture.expected_envelope
      );

    expect(
      structuredEditProviderBatchExecutionReceiptReplayWorkflowResultEnvelope(
        batchReceiptReplayWorkflowResult
      )
    ).toEqual(expected);
    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowResultEnvelope(expected)
    ).toEqual({
      batchReceiptReplayWorkflowResult
    });
  });

  it('conforms to the slice-595 structured-edit provider batch execution receipt replay workflow result transport rejection fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_result_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowResultEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-596 structured-edit provider batch execution receipt replay workflow result envelope application fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_receipt_replay_workflow_result_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderBatchExecutionReceiptReplayWorkflowResultEnvelope(
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowResultEnvelope(
          fixture.structured_edit_provider_batch_execution_receipt_replay_workflow_result_envelope
        )
      )
    ).toEqual({
      batchReceiptReplayWorkflowResult:
        normalizeStructuredEditProviderBatchExecutionReceiptReplayWorkflowResult(
          fixture.expected_batch_receipt_replay_workflow_result
        )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReceiptReplayWorkflowResultEnvelope(
          rejectionCase.envelope
        )
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-529 structured-edit provider batch execution handoff fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionHandoffFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_handoff')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            batchExecutionHandoff: normalizeStructuredEditProviderBatchExecutionHandoff(
              entry.batch_execution_handoff
            )
          })
        )
      ).toEqual({
        batchExecutionHandoff: normalizeStructuredEditProviderBatchExecutionHandoff(
          entry.batch_execution_handoff
        )
      });
    }
  });

  it('conforms to the slice-530 structured-edit provider batch execution handoff transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionHandoffEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_handoff_envelope')
    );
    const batchExecutionHandoff = normalizeStructuredEditProviderBatchExecutionHandoff(
      fixture.structured_edit_provider_batch_execution_handoff
    );
    const expected = normalizeStructuredEditProviderBatchExecutionHandoffEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderBatchExecutionHandoffEnvelope(batchExecutionHandoff)).toEqual(
      expected
    );
    expect(importStructuredEditProviderBatchExecutionHandoffEnvelope(expected)).toEqual({
      batchExecutionHandoff
    });
  });

  it('conforms to the slice-531 structured-edit provider batch execution handoff transport rejection fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionHandoffEnvelopeRejectionFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_handoff_envelope_rejection'
        )
      );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionHandoffEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-532 structured-edit provider batch execution handoff envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionHandoffEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_handoff_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderBatchExecutionHandoffEnvelope(
        normalizeStructuredEditProviderBatchExecutionHandoffEnvelope(
          fixture.structured_edit_provider_batch_execution_handoff_envelope
        )
      )
    ).toEqual({
      batchExecutionHandoff: normalizeStructuredEditProviderBatchExecutionHandoff(
        fixture.expected_batch_execution_handoff
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionHandoffEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-518 structured-edit provider execution plan transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionPlanEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_plan_envelope')
    );
    const executionPlan = normalizeStructuredEditProviderExecutionPlan(
      fixture.structured_edit_provider_execution_plan
    );
    const expected = normalizeStructuredEditProviderExecutionPlanEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderExecutionPlanEnvelope(executionPlan)).toEqual(expected);
    expect(importStructuredEditProviderExecutionPlanEnvelope(expected)).toEqual({
      executionPlan
    });
  });

  it('conforms to the slice-519 structured-edit provider execution plan transport rejection fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionPlanEnvelopeRejectionFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_plan_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditProviderExecutionPlanEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-520 structured-edit provider execution plan envelope application fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionPlanEnvelopeApplicationFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_plan_envelope_application')
    );

    expect(
      importStructuredEditProviderExecutionPlanEnvelope(
        normalizeStructuredEditProviderExecutionPlanEnvelope(
          fixture.structured_edit_provider_execution_plan_envelope
        )
      )
    ).toEqual({
      executionPlan: normalizeStructuredEditProviderExecutionPlan(fixture.expected_execution_plan)
    });

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditProviderExecutionPlanEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-521 structured-edit provider batch execution plan fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionPlanFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_plan')
    );

    for (const testCase of fixture.cases) {
      const batchExecutionPlan = normalizeStructuredEditProviderBatchExecutionPlan(
        testCase.batch_execution_plan
      );

      expect(
        JSON.parse(JSON.stringify(batchExecutionPlan)) as StructuredEditProviderBatchExecutionPlan
      ).toEqual(batchExecutionPlan);
    }
  });

  it('conforms to the slice-522 structured-edit provider batch execution plan transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionPlanEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_plan_envelope')
    );
    const batchExecutionPlan = normalizeStructuredEditProviderBatchExecutionPlan(
      fixture.structured_edit_provider_batch_execution_plan
    );
    const expected = normalizeStructuredEditProviderBatchExecutionPlanEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderBatchExecutionPlanEnvelope(batchExecutionPlan)).toEqual(expected);
    expect(importStructuredEditProviderBatchExecutionPlanEnvelope(expected)).toEqual({
      batchExecutionPlan
    });
  });

  it('conforms to the slice-523 structured-edit provider batch execution plan transport rejection fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionPlanEnvelopeRejectionFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_plan_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionPlanEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-524 structured-edit provider batch execution plan envelope application fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionPlanEnvelopeApplicationFixture>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_plan_envelope_application'
      )
    );

    expect(
      importStructuredEditProviderBatchExecutionPlanEnvelope(
        normalizeStructuredEditProviderBatchExecutionPlanEnvelope(
          fixture.structured_edit_provider_batch_execution_plan_envelope
        )
      )
    ).toEqual({
      batchExecutionPlan: normalizeStructuredEditProviderBatchExecutionPlan(
        fixture.expected_batch_execution_plan
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionPlanEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-462 structured-edit provider execution application transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionApplicationEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_application_envelope')
    );
    const application = normalizeStructuredEditProviderExecutionApplication(
      fixture.structured_edit_provider_execution_application
    );
    const expected = normalizeStructuredEditProviderExecutionApplicationEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderExecutionApplicationEnvelope(application)).toEqual(expected);
    expect(importStructuredEditProviderExecutionApplicationEnvelope(expected)).toEqual({
      providerExecutionApplication: application
    });
  });

  it('conforms to the slice-463 structured-edit provider execution application transport rejection fixture', () => {
    const fixture = readFixture<StructuredEditProviderExecutionApplicationEnvelopeRejectionFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_execution_application_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionApplicationEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-464 structured-edit provider execution application envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderExecutionApplicationEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_execution_application_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderExecutionApplicationEnvelope(
        normalizeStructuredEditProviderExecutionApplicationEnvelope(
          fixture.structured_edit_provider_execution_application_envelope
        )
      )
    ).toEqual({
      providerExecutionApplication: normalizeStructuredEditProviderExecutionApplication(
        fixture.expected_application
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderExecutionApplicationEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-677 structured-edit crispr overmatch fail closed fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath('structured_edit_crispr_overmatch_fail_closed')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            report: normalizeStructuredEditExecutionReport(entry.report)
          })
        )
      ).toEqual({
        report: normalizeStructuredEditExecutionReport(entry.report)
      });
    }
  });

  it('conforms to the slice-695 structured-edit crispr acceptance scenario fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath('structured_edit_crispr_acceptance_scenario')
    );

    expect(fixture.metadata.canonical_operation_kinds).toEqual(['insert', 'replace', 'delete']);
    expect(fixture.metadata.remove_alias_encoded).toBe(false);
    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            report: normalizeStructuredEditExecutionReport(entry.report)
          })
        )
      ).toEqual({
        report: normalizeStructuredEditExecutionReport(entry.report)
      });
    }
  });

  it('conforms to the slice-678 structured-edit crispr append fallback insert fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath('structured_edit_crispr_append_fallback_insert')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            report: normalizeStructuredEditExecutionReport(entry.report)
          })
        )
      ).toEqual({
        report: normalizeStructuredEditExecutionReport(entry.report)
      });
    }
  });

  it('conforms to the slice-679 structured-edit crispr ruby comment owned rewrite delete parity fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath('structured_edit_crispr_ruby_comment_owned_rewrite_delete_parity')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            report: normalizeStructuredEditExecutionReport(entry.report)
          })
        )
      ).toEqual({
        report: normalizeStructuredEditExecutionReport(entry.report)
      });
    }
  });

  it('conforms to the slice-680 structured-edit crispr ruby callable destination move parity fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath('structured_edit_crispr_ruby_callable_destination_move_parity')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            report: normalizeStructuredEditExecutionReport(entry.report)
          })
        )
      ).toEqual({
        report: normalizeStructuredEditExecutionReport(entry.report)
      });
    }
  });

  it('conforms to the slice-681 structured-edit crispr markdown heading section replace parity fixture', () => {
    const fixture = readFixture<any>(
      ...diagnosticsFixturePath('structured_edit_crispr_markdown_heading_section_replace_parity')
    );

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            report: normalizeStructuredEditExecutionReport(entry.report)
          })
        )
      ).toEqual({
        report: normalizeStructuredEditExecutionReport(entry.report)
      });
    }
  });

  it('conforms to the slice-682 structured-edit crispr example parity report fixture', () => {
    const fixture = readFixture<{ report: StructuredEditCrisprExampleParityReport }>(
      ...diagnosticsFixturePath('structured_edit_crispr_example_parity_report')
    );

    expect(
      JSON.parse(
        JSON.stringify({
          report: fixture.report
        })
      )
    ).toEqual({
      report: fixture.report
    });
  });

  it('conforms to the slice-689 structured-edit crispr parity substrate report fixture', () => {
    const fixture = readFixture<{ report: StructuredEditCrisprExampleParityReport }>(
      ...diagnosticsFixturePath('structured_edit_crispr_parity_substrate_report')
    );

    expect(
      JSON.parse(
        JSON.stringify({
          report: fixture.report
        })
      )
    ).toEqual({
      report: fixture.report
    });
  });

  it('conforms to the slice-696 structured-edit kettle-jem primitive gap report fixture', () => {
    const fixture = readFixture<{ report: StructuredEditKettleJemPrimitiveGapReport }>(
      ...diagnosticsFixturePath('structured_edit_kettle_jem_primitive_gap_report')
    );

    expect(
      JSON.parse(
        JSON.stringify({
          report: fixture.report
        })
      )
    ).toEqual({
      report: fixture.report
    });
  });

  it('conforms to the slice-697 content recipe execution envelope fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        request_envelope: any;
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('content_recipe_execution_envelope'));

    for (const entry of fixture.cases) {
      expect(
        JSON.parse(
          JSON.stringify({
            requestEnvelope: entry.request_envelope,
            reportEnvelope: entry.report_envelope
          })
        )
      ).toEqual({
        requestEnvelope: entry.request_envelope,
        reportEnvelope: entry.report_envelope
      });
    }
  });

  it('conforms to the slice-698 single-file README heading-section acceptance fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        request_envelope: any;
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('single_file_readme_heading_section_acceptance'));

    for (const entry of fixture.cases) {
      expect(entry.request_envelope.request.relative_path).toBe('README.md');
      expect(entry.report_envelope.report.request.relative_path).toBe('README.md');
      expect(entry.report_envelope.report.final_content.length).toBeGreaterThan(0);
      expect(entry.report_envelope.report.step_reports.length).toBe(
        entry.report_envelope.report.request.steps.length
      );
    }
  });

  it('conforms to the slice-699 native structured-edit recipe steps fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('native_structured_edit_recipe_steps'));

    for (const entry of fixture.cases) {
      const operationKinds = entry.report_envelope.report.step_reports.map(
        (step: any) => step.application?.request.operation_kind
      );
      expect(operationKinds).toEqual(['replace', 'insert', 'delete']);
      expect(entry.report_envelope.report.changed).toBe(true);
    }
  });

  it('conforms to the slice-700 Ruby Gemfile signature merge acceptance fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        label: string;
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('ruby_gemfile_signature_merge_acceptance'));

    for (const entry of fixture.cases) {
      const report = entry.report_envelope.report as any;
      expect(report.request.steps[0]?.merge_profile?.signature_profile).toBe(
        'gemfile_declarations'
      );
      if (entry.label === 'gemfile-cross-nesting-duplicates-fail-closed') {
        expect(report.changed).toBe(false);
        expect(report.step_reports[0]?.status).toBe('failed');
      }
    }
  });

  it('conforms to the slice-701 Ruby gemspec native boundary report fixture', () => {
    const report = readFixture<{
      kind: string;
      native_recipe_surface: {
        signature_profile: string;
      };
      wrapper_required_behaviors: readonly {
        name: string;
      }[];
      example_native_recipe: any;
    }>(...diagnosticsFixturePath('ruby_gemspec_native_boundary_report'));

    expect(report.kind).toBe('ruby_gemspec_native_boundary_report');
    expect(report.native_recipe_surface.signature_profile).toBe('gemspec_declarations');
    expect(report.wrapper_required_behaviors.map((behavior) => behavior.name)).toContain(
      'dependency_ruby_floor_comment_alignment'
    );
    expect(report.example_native_recipe.request.steps[0]?.merge_profile?.signature_profile).toBe(
      'gemspec_declarations'
    );
  });

  it('conforms to the slice-702 Ruby gemspec signature merge acceptance fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('ruby_gemspec_signature_merge_acceptance'));

    for (const entry of fixture.cases) {
      const report = entry.report_envelope.report as any;
      expect(report.request.steps[0]?.merge_profile?.signature_profile).toBe(
        'gemspec_declarations'
      );
      expect(report.final_content).toContain('spec.add_development_dependency("rubocop"');
    }
  });

  it('conforms to the slice-703 Ruby gemspec field policy acceptance fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('ruby_gemspec_field_policy_acceptance'));

    for (const entry of fixture.cases) {
      const finalContent = entry.report_envelope.report.final_content;
      expect(finalContent).toContain('Real project summary');
      expect(finalContent).not.toContain('spec.license =');
    }
  });

  it('conforms to the slice-704 Ruby gemspec dependency section policy acceptance fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('ruby_gemspec_dependency_section_policy_acceptance'));

    for (const entry of fixture.cases) {
      const finalContent = entry.report_envelope.report.final_content;
      expect(finalContent).not.toContain('add_development_dependency("json"');
      expect(finalContent).toContain('add_development_dependency("rubocop"');
    }
  });

  it('conforms to the slice-705 Ruby gemspec files policy acceptance fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        label: string;
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('ruby_gemspec_files_policy_acceptance'));

    for (const entry of fixture.cases) {
      if (entry.label === 'gemspec-files-literal-dir-union-and-duplicate-cleanup') {
        const finalContent = entry.report_envelope.report.final_content;
        expect(finalContent.match(/spec\.files =/g)?.length).toBe(1);
        expect(finalContent).toContain('sig/**/*.rbs');
      }
    }
  });

  it('conforms to the slice-706 Ruby gemspec version-loader policy acceptance fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        label: string;
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('ruby_gemspec_version_loader_policy_acceptance'));

    for (const entry of fixture.cases) {
      const finalContent = entry.report_envelope.report.final_content;
      if (entry.label === 'modern-ruby-inline-version-loader') {
        expect(finalContent).not.toContain('gem_version =');
      }
      if (entry.label === 'legacy-ruby-gem-version-preamble') {
        expect(finalContent).toContain('spec.version = gem_version');
      }
    }
  });

  it('conforms to the slice-707 runtime facts runtime context fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        label: string;
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('runtime_facts_context'));

    for (const entry of fixture.cases) {
      const report = entry.report_envelope.report as any;
      const runtimeFacts = report.request.runtime_context?.facts as { schema?: string } | undefined;
      expect(runtimeFacts?.schema).toBe('runtime_facts.v1');

      if (entry.label === 'dependency-floor-comments-from-project-facts') {
        expect(report.final_content).toContain('# Required for Ruby < 3.4.');
        expect(report.step_reports[0]?.metadata?.consumed_fact_id).toBe('dependency.ruby_floor');
      }
      if (entry.label === 'dependency-floor-comments-missing-project-facts-fail-closed') {
        expect(report.changed).toBe(false);
        expect(report.step_reports[0]?.status).toBe('failed');
      }
    }
  });

  it('conforms to the slice-708 Ruby gemspec self-dependency policy acceptance fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        label: string;
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('ruby_gemspec_self_dependency_policy_acceptance'));

    for (const entry of fixture.cases) {
      const report = entry.report_envelope.report as any;

      if (entry.label === 'delete-active-self-dependencies-preserve-comments') {
        expect(report.final_content).not.toContain('spec.add_dependency "demo", "~> 1.0"');
        expect(report.final_content).toContain('# spec.add_dependency "demo", "~> 0"');
        expect(report.step_reports[0]?.metadata?.operation).toBe('delete');
      }
      if (entry.label === 'missing-project-identity-fails-closed') {
        expect(report.step_reports[0]?.status).toBe('failed');
      }
    }
  });

  it('conforms to the slice-709 Ruby Gemfile self-dependency policy acceptance fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        label: string;
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('ruby_gemfile_self_dependency_policy_acceptance'));

    for (const entry of fixture.cases) {
      const report = entry.report_envelope.report as any;

      if (entry.label === 'delete-gemfile-self-dependencies-across-nesting') {
        expect(report.final_content).not.toContain('gem "demo", "~> 1.0"');
        expect(report.final_content).not.toContain('path: "../dev/demo"');
        expect(report.final_content).toContain('# gem "demo", "~> 0"');
        expect(report.final_content).toContain('gem "fallback-gem"');
        expect(report.step_reports[0]?.metadata?.operation).toBe('delete');
      }
      if (entry.label === 'missing-project-identity-fails-closed') {
        expect(report.step_reports[0]?.status).toBe('failed');
      }
    }
  });

  it('conforms to the slice-710 Ruby Appraisals self-dependency policy acceptance fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        label: string;
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('ruby_appraisals_self_dependency_policy_acceptance'));

    for (const entry of fixture.cases) {
      const report = entry.report_envelope.report as any;

      if (entry.label === 'delete-appraisals-self-dependencies') {
        expect(report.final_content).not.toContain('gem "demo"');
        expect(report.final_content).toContain('appraise("rails-6")');
        expect(report.final_content).toContain('gem "rspec" # Testing');
        expect(report.step_reports[0]?.metadata?.operation).toBe('delete');
      }
      if (entry.label === 'missing-project-identity-fails-closed') {
        expect(report.step_reports[0]?.status).toBe('failed');
      }
    }
  });

  it('conforms to the slice-711 Ruby Appraisals min-ruby prune policy acceptance fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        label: string;
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('ruby_appraisals_min_ruby_prune_policy_acceptance'));

    for (const entry of fixture.cases) {
      const report = entry.report_envelope.report as any;

      if (entry.label === 'delete-ruby-appraisals-below-min-ruby') {
        expect(report.final_content).not.toContain('ruby-2-3');
        expect(report.final_content).not.toContain('ruby-2-7');
        expect(report.final_content).not.toContain('ruby-3-0');
        expect(report.final_content).toContain('ruby-3-2');
        expect(report.final_content).toContain('appraise "style"');
        expect(report.step_reports[0]?.metadata?.operation).toBe('delete');
        expect(report.final_content).not.toContain('\n\n\n');
      }
      if (entry.label === 'missing-min-ruby-fails-closed') {
        expect(report.step_reports[0]?.status).toBe('failed');
      }
    }
  });

  it('conforms to the slice-712 CHANGELOG Unreleased normalization acceptance fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        label: string;
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('changelog_unreleased_normalization_acceptance'));

    for (const entry of fixture.cases) {
      const report = entry.report_envelope.report as any;

      if (entry.label === 'create-unreleased-section-from-supplied-entries') {
        const unreleasedIndex = report.final_content.indexOf('## Unreleased');
        const releaseIndex = report.final_content.indexOf('## 1.2.0');
        expect(unreleasedIndex).toBeGreaterThanOrEqual(0);
        expect(releaseIndex).toBeGreaterThanOrEqual(0);
        expect(unreleasedIndex).toBeLessThan(releaseIndex);
        expect(report.final_content).toContain('- Added native Markdown recipe boundary.');
        expect(report.final_content).toContain('- Existing release.');
        expect(report.step_reports[0]?.metadata?.operation).toBe('insert_or_replace_section');
      }
      if (entry.label === 'missing-entries-fails-closed') {
        expect(report.step_reports[0]?.status).toBe('failed');
      }
    }
  });

  it('conforms to the slice-713 README supplied metadata synchronization acceptance fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        label: string;
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('readme_supplied_metadata_synchronization_acceptance'));

    for (const entry of fixture.cases) {
      const report = entry.report_envelope.report as any;

      if (entry.label === 'sync-readme-heading-and-summary-from-supplied-metadata') {
        expect(report.final_content.startsWith('# Demo Toolkit\n')).toBe(true);
        expect(report.final_content).toContain('A deterministic toolkit for structured merges.');
        expect(report.final_content).toContain('Destination usage.');
        expect(report.step_reports[0]?.metadata?.consumed_context).toBe('readme_metadata.title');
        expect(report.step_reports[1]?.metadata?.consumed_context).toBe('readme_metadata.summary');
      }
      if (entry.label === 'missing-readme-metadata-fails-closed') {
        expect(report.step_reports[0]?.status).toBe('failed');
      }
    }
  });

  it('conforms to the slice-714 supplied Markdown pruning acceptance fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        label: string;
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('supplied_markdown_pruning_acceptance'));

    for (const entry of fixture.cases) {
      const report = entry.report_envelope.report as any;

      if (entry.label === 'prune-supplied-table-rows-and-reference-definitions') {
        expect(report.final_content).not.toContain('Works with JRuby');
        expect(report.final_content).not.toContain('[jruby-9.4]:');
        expect(report.final_content).not.toContain('[jruby-head]:');
        expect(report.final_content).toContain('Works with MRI Ruby');
        expect(report.final_content).toContain('[ruby-3.2]:');
        expect(report.step_reports[0]?.metadata?.deleted_rows).toBe(1);
        expect(report.step_reports[1]?.metadata?.deleted_reference_definitions).toBe(2);
      }
      if (entry.label === 'missing-prune-selectors-fails-closed') {
        expect(report.step_reports[0]?.status).toBe('failed');
      }
    }
  });

  it('conforms to the slice-715 supplied source selector deletion acceptance fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        label: string;
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('supplied_source_selector_deletion_acceptance'));

    for (const entry of fixture.cases) {
      const report = entry.report_envelope.report as any;

      if (entry.label === 'delete-supplied-structural-owner-ranges') {
        expect(report.final_content).not.toContain('kettle/scaffold');
        expect(report.final_content).not.toContain('task :scaffold');
        expect(report.final_content).toContain('require "bundler/gem_tasks"');
        expect(report.final_content).toContain('task :spec');
        expect(report.final_content).not.toContain('\n\n\n');
        expect(report.step_reports[0]?.metadata?.deleted_ranges).toBe(2);
      }
      if (entry.label === 'missing-delete-selectors-fails-closed') {
        expect(report.step_reports[0]?.status).toBe('failed');
      }
    }
  });

  it('conforms to the slice-716 supplied YAML snippet synchronization acceptance fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        label: string;
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('supplied_yaml_snippet_synchronization_acceptance'));

    for (const entry of fixture.cases) {
      const report = entry.report_envelope.report as any;

      if (entry.label === 'apply-supplied-sections-and-scalar-pins') {
        expect(report.final_content).toContain('concurrency:');
        expect(report.final_content).toContain('permissions:');
        // The pins are fixture placeholders (fixtures 8b6ce65). Read them from
        // the supplied template so action pin bumps cannot rewrite them here.
        const pins = [
          ...String(report.request.template_content).matchAll(/uses: (\S+@[0-9a-f]{40})/g)
        ].map((match) => match[1]);
        expect(pins).toHaveLength(2);
        for (const pin of pins) {
          expect(report.final_content).toContain(pin);
        }
        expect(report.final_content).not.toContain('actions/checkout@v3');
        expect(report.final_content).not.toContain('ruby/setup-ruby@v1');
        expect(report.final_content).toContain('gemfiles/current.gemfile');
        expect(report.final_content).toContain('ruby-version: ${{ matrix.ruby }}');
        expect(report.step_reports[0]?.metadata?.updated_sections).toBe(2);
        expect(report.step_reports[1]?.metadata?.updated_scalars).toBe(2);
      }
      if (entry.label === 'missing-yaml-updates-fails-closed') {
        expect(report.step_reports[0]?.status).toBe('failed');
      }
    }
  });

  it('conforms to the slice-717 supplied managed text block replacement acceptance fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        label: string;
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('supplied_managed_text_block_replacement_acceptance'));

    for (const entry of fixture.cases) {
      const report = entry.report_envelope.report as any;

      if (entry.label === 'replace-existing-managed-text-block') {
        expect(report.final_content).toContain('gem "debug", "~> 1.9"');
        expect(report.final_content).toContain('gem "irb", "~> 1.15"');
        expect(report.final_content).not.toContain('old-debug');
        expect(report.final_content).toContain('gem "rake"');
        expect(report.final_content).toContain('gem "rspec"');
        expect(report.step_reports[0]?.metadata?.replaced_blocks).toBe(1);
      }
      if (entry.label === 'append-missing-managed-text-block') {
        expect(report.final_content).toContain('# <<kettle-jem:generated>>');
        expect(report.final_content).toContain('# (no shunted dependencies)');
        expect(report.step_reports[0]?.metadata?.appended_blocks).toBe(1);
      }
      if (entry.label === 'missing-managed-block-updates-fails-closed') {
        expect(report.step_reports[0]?.status).toBe('failed');
      }
    }
  });

  it('conforms to the slice-718 supplied YAML placeholder scalar backfill acceptance fixture', () => {
    const fixture = readFixture<{
      cases: readonly {
        label: string;
        report_envelope: any;
      }[];
    }>(...diagnosticsFixturePath('supplied_yaml_placeholder_scalar_backfill_acceptance'));

    for (const entry of fixture.cases) {
      const report = entry.report_envelope.report as any;

      if (entry.label === 'backfill-placeholder-and-blank-scalars') {
        expect(report.final_content).toContain('name: "demo-toolkit"');
        expect(report.final_content).toContain("namespace: 'Demo::Toolkit'");
        expect(report.final_content).toContain('homepage: "https://example.invalid/existing"');
        expect(report.final_content).toContain('# ENV: KJ_GEM_NAME');
        expect(report.final_content).toContain('# keep concrete value');
        expect(report.step_reports[0]?.metadata?.updated_scalars).toBe(2);
        expect(report.step_reports[0]?.metadata?.preserved_scalars).toBe(1);
      }
      if (entry.label === 'missing-yaml-scalar-backfills-fails-closed') {
        expect(report.step_reports[0]?.status).toBe('failed');
      }
    }
  });

  it('conforms to the slice-683 structured-edit callable destination request fixture', () => {
    const fixture = readFixture<StructuredEditRequestFixture>(
      ...diagnosticsFixturePath('structured_edit_callable_destination_request')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            request: normalizeStructuredEditRequest(entry.request)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        request: normalizeStructuredEditRequest(entry.request)
      }))
    );
  });

  it('conforms to the slice-687 structured-edit parity selection semantics fixture', () => {
    const fixture = readFixture<StructuredEditParitySelectionSemanticsFixture>(
      ...diagnosticsFixturePath('structured_edit_parity_selection_semantics')
    );

    expect(
      fixture.cases.map((entry) => ({
        label: entry.label,
        request: normalizeStructuredEditRequest(entry.request)
      }))
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        request: normalizeStructuredEditRequest(entry.request)
      }))
    );
  });

  it('conforms to the slice-688 structured-edit parity match semantics fixture', () => {
    const fixture = readFixture<StructuredEditParityMatchSemanticsFixture>(
      ...diagnosticsFixturePath('structured_edit_parity_match_semantics')
    );

    expect(
      fixture.cases.map((entry) => ({
        label: entry.label,
        request: normalizeStructuredEditRequest(entry.request)
      }))
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        request: normalizeStructuredEditRequest(entry.request)
      }))
    );
  });

  it('conforms to the slice-692 structured-edit operation triad parity fixture', () => {
    const fixture = readFixture<StructuredEditOperationTriadParityFixture>(
      ...diagnosticsFixturePath('structured_edit_operation_triad_parity')
    );

    expect(fixture.metadata.canonical_operation_kinds).toEqual(['insert', 'replace', 'delete']);
    expect(fixture.metadata.remove_alias_encoded).toBe(false);
    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            application: normalizeStructuredEditApplication(entry.application)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        application: normalizeStructuredEditApplication(entry.application)
      }))
    );
  });

  it('conforms to the slice-439 structured-edit execution report transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditExecutionReportEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_execution_report_envelope')
    );
    const report = normalizeStructuredEditExecutionReport(fixture.structured_edit_execution_report);
    const expected = normalizeStructuredEditExecutionReportEnvelope(fixture.expected_envelope);

    expect(structuredEditExecutionReportEnvelope(report)).toEqual(expected);
    expect(importStructuredEditExecutionReportEnvelope(expected)).toEqual({ report });
  });

  it('conforms to the slice-440 structured-edit execution report transport rejection fixture', () => {
    const fixture = readFixture<StructuredEditExecutionReportEnvelopeRejectionFixture>(
      ...diagnosticsFixturePath('structured_edit_execution_report_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditExecutionReportEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-441 structured-edit execution report envelope application fixture', () => {
    const fixture = readFixture<StructuredEditExecutionReportEnvelopeApplicationFixture>(
      ...diagnosticsFixturePath('structured_edit_execution_report_envelope_application')
    );

    expect(
      importStructuredEditExecutionReportEnvelope(
        normalizeStructuredEditExecutionReportEnvelope(
          fixture.structured_edit_execution_report_envelope
        )
      )
    ).toEqual({
      report: normalizeStructuredEditExecutionReport(fixture.expected_report)
    });

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditExecutionReportEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-442 structured-edit batch request fixture', () => {
    const fixture = readFixture<StructuredEditBatchRequestFixture>(
      ...diagnosticsFixturePath('structured_edit_batch_request')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            batchRequest: normalizeStructuredEditBatchRequest(entry.batch_request)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        batchRequest: normalizeStructuredEditBatchRequest(entry.batch_request)
      }))
    );
  });

  it('conforms to the slice-457 structured-edit provider batch execution request fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionRequestFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_request')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            batchExecutionRequest: normalizeStructuredEditProviderBatchExecutionRequest(
              entry.batch_execution_request
            )
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        batchExecutionRequest: normalizeStructuredEditProviderBatchExecutionRequest(
          entry.batch_execution_request
        )
      }))
    );
  });

  it('conforms to the slice-458 structured-edit provider batch execution request transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionRequestEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_request_envelope')
    );
    const batchExecutionRequest = normalizeStructuredEditProviderBatchExecutionRequest(
      fixture.structured_edit_provider_batch_execution_request
    );
    const expected = normalizeStructuredEditProviderBatchExecutionRequestEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderBatchExecutionRequestEnvelope(batchExecutionRequest)).toEqual(
      expected
    );
    expect(importStructuredEditProviderBatchExecutionRequestEnvelope(expected)).toEqual({
      batchExecutionRequest
    });
  });

  it('conforms to the slice-459 structured-edit provider batch execution request transport rejection fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionRequestEnvelopeRejectionFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_request_envelope_rejection'
        )
      );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionRequestEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-460 structured-edit provider batch execution request envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionRequestEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_request_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderBatchExecutionRequestEnvelope(
        normalizeStructuredEditProviderBatchExecutionRequestEnvelope(
          fixture.structured_edit_provider_batch_execution_request_envelope
        )
      )
    ).toEqual({
      batchExecutionRequest: normalizeStructuredEditProviderBatchExecutionRequest(
        fixture.expected_batch_execution_request
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionRequestEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-473 structured-edit provider batch execution dispatch fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionDispatchFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_dispatch')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            batchDispatch: normalizeStructuredEditProviderBatchExecutionDispatch(
              entry.batch_dispatch
            )
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        batchDispatch: normalizeStructuredEditProviderBatchExecutionDispatch(entry.batch_dispatch)
      }))
    );
  });

  it('conforms to the slice-474 structured-edit provider batch execution dispatch transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionDispatchEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_dispatch_envelope')
    );
    const batchDispatch = normalizeStructuredEditProviderBatchExecutionDispatch(
      fixture.structured_edit_provider_batch_execution_dispatch
    );
    const expected = normalizeStructuredEditProviderBatchExecutionDispatchEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderBatchExecutionDispatchEnvelope(batchDispatch)).toEqual(expected);
    expect(importStructuredEditProviderBatchExecutionDispatchEnvelope(expected)).toEqual({
      batchDispatch
    });
  });

  it('conforms to the slice-475 structured-edit provider batch execution dispatch transport rejection fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionDispatchEnvelopeRejectionFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_dispatch_envelope_rejection'
        )
      );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionDispatchEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-476 structured-edit provider batch execution dispatch envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionDispatchEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_dispatch_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderBatchExecutionDispatchEnvelope(
        normalizeStructuredEditProviderBatchExecutionDispatchEnvelope(
          fixture.structured_edit_provider_batch_execution_dispatch_envelope
        )
      )
    ).toEqual({
      batchDispatch: normalizeStructuredEditProviderBatchExecutionDispatch(
        fixture.expected_batch_dispatch
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionDispatchEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-465 structured-edit provider batch execution report fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionReportFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_report')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            batchReport: normalizeStructuredEditProviderBatchExecutionReport(entry.batch_report)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        batchReport: normalizeStructuredEditProviderBatchExecutionReport(entry.batch_report)
      }))
    );
  });

  it('conforms to the slice-466 structured-edit provider batch execution report transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionReportEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_provider_batch_execution_report_envelope')
    );
    const batchReport = normalizeStructuredEditProviderBatchExecutionReport(
      fixture.structured_edit_provider_batch_execution_report
    );
    const expected = normalizeStructuredEditProviderBatchExecutionReportEnvelope(
      fixture.expected_envelope
    );

    expect(structuredEditProviderBatchExecutionReportEnvelope(batchReport)).toEqual(expected);
    expect(importStructuredEditProviderBatchExecutionReportEnvelope(expected)).toEqual({
      batchReport
    });
  });

  it('conforms to the slice-467 structured-edit provider batch execution report transport rejection fixture', () => {
    const fixture = readFixture<StructuredEditProviderBatchExecutionReportEnvelopeRejectionFixture>(
      ...diagnosticsFixturePath(
        'structured_edit_provider_batch_execution_report_envelope_rejection'
      )
    );

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReportEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-468 structured-edit provider batch execution report envelope application fixture', () => {
    const fixture =
      readFixture<StructuredEditProviderBatchExecutionReportEnvelopeApplicationFixture>(
        ...diagnosticsFixturePath(
          'structured_edit_provider_batch_execution_report_envelope_application'
        )
      );

    expect(
      importStructuredEditProviderBatchExecutionReportEnvelope(
        normalizeStructuredEditProviderBatchExecutionReportEnvelope(
          fixture.structured_edit_provider_batch_execution_report_envelope
        )
      )
    ).toEqual({
      batchReport: normalizeStructuredEditProviderBatchExecutionReport(
        fixture.expected_batch_report
      )
    });

    for (const rejectionCase of fixture.cases) {
      expect(
        importStructuredEditProviderBatchExecutionReportEnvelope(rejectionCase.envelope)
      ).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-443 structured-edit batch report fixture', () => {
    const fixture = readFixture<StructuredEditBatchReportFixture>(
      ...diagnosticsFixturePath('structured_edit_batch_report')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          fixture.cases.map((entry) => ({
            label: entry.label,
            batchReport: normalizeStructuredEditBatchReport(entry.batch_report)
          }))
        )
      )
    ).toEqual(
      fixture.cases.map((entry) => ({
        label: entry.label,
        batchReport: normalizeStructuredEditBatchReport(entry.batch_report)
      }))
    );
  });

  it('conforms to the slice-444 structured-edit batch report transport envelope fixture', () => {
    const fixture = readFixture<StructuredEditBatchReportEnvelopeFixture>(
      ...diagnosticsFixturePath('structured_edit_batch_report_envelope')
    );
    const batchReport = normalizeStructuredEditBatchReport(fixture.structured_edit_batch_report);
    const expected = normalizeStructuredEditBatchReportEnvelope(fixture.expected_envelope);

    expect(structuredEditBatchReportEnvelope(batchReport)).toEqual(expected);
    expect(importStructuredEditBatchReportEnvelope(expected)).toEqual({ batchReport });
  });

  it('conforms to the slice-445 structured-edit batch report transport rejection fixture', () => {
    const fixture = readFixture<StructuredEditBatchReportEnvelopeRejectionFixture>(
      ...diagnosticsFixturePath('structured_edit_batch_report_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditBatchReportEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-446 structured-edit batch report envelope application fixture', () => {
    const fixture = readFixture<StructuredEditBatchReportEnvelopeApplicationFixture>(
      ...diagnosticsFixturePath('structured_edit_batch_report_envelope_application')
    );

    expect(
      importStructuredEditBatchReportEnvelope(
        normalizeStructuredEditBatchReportEnvelope(fixture.structured_edit_batch_report_envelope)
      )
    ).toEqual({
      batchReport: normalizeStructuredEditBatchReport(fixture.expected_batch_report)
    });

    for (const rejectionCase of fixture.cases) {
      expect(importStructuredEditBatchReportEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-211 projected child-review cases fixture', () => {
    const projectedCasesFixture = readFixture<ProjectedChildReviewCasesFixture>(
      ...diagnosticsFixturePath('projected_child_review_cases')
    );

    expect(
      JSON.parse(
        JSON.stringify(
          projectedCasesFixture.cases.map((entry) => normalizeProjectedChildReviewCase(entry))
        )
      )
    ).toEqual(projectedCasesFixture.cases.map((entry) => normalizeProjectedChildReviewCase(entry)));
  });

  it('conforms to the slice-227 projected child-review groups fixture', () => {
    const fixture = readFixture<ProjectedChildReviewGroupsFixture>(
      'diagnostics',
      'slice-227-projected-child-review-groups',
      'projected-child-review-groups.json'
    );

    expect(
      groupProjectedChildReviewCases(
        fixture.cases.map((entry) => normalizeProjectedChildReviewCase(entry))
      )
    ).toEqual(fixture.expected_groups.map((entry) => normalizeProjectedChildReviewGroup(entry)));
  });

  it('conforms to the slice-230 projected child-review group progress fixture', () => {
    const fixture = readFixture<ProjectedChildReviewGroupProgressFixture>(
      'diagnostics',
      'slice-230-projected-child-review-group-progress',
      'projected-child-review-group-progress.json'
    );

    expect(
      summarizeProjectedChildReviewGroupProgress(
        fixture.groups.map((entry) => normalizeProjectedChildReviewGroup(entry)),
        fixture.resolved_case_ids
      )
    ).toEqual(
      fixture.expected_progress.map((entry) => normalizeProjectedChildReviewGroupProgress(entry))
    );
  });

  it('conforms to the slice-233 projected child-review groups ready-for-apply fixture', () => {
    const fixture = readFixture<ProjectedChildReviewGroupsReadyForApplyFixture>(
      'diagnostics',
      'slice-233-projected-child-review-groups-ready-for-apply',
      'projected-child-review-groups-ready-for-apply.json'
    );

    expect(
      selectProjectedChildReviewGroupsReadyForApply(
        fixture.groups.map((entry) => normalizeProjectedChildReviewGroup(entry)),
        fixture.resolved_case_ids
      )
    ).toEqual(
      fixture.expected_ready_groups.map((entry) => normalizeProjectedChildReviewGroup(entry))
    );
  });

  it('conforms to the slice-236 delegated child group review request fixture', () => {
    const fixture = readFixture<ProjectedChildGroupReviewRequestFixture>(
      'diagnostics',
      'slice-236-delegated-child-group-review-request',
      'delegated-child-group-review-request.json'
    );

    const group = normalizeProjectedChildReviewGroup(fixture.group);
    expect(reviewRequestIdForProjectedChildGroup(group)).toBe(fixture.expected_request.id);
    expect(projectedChildGroupReviewRequest(group, fixture.family)).toEqual(
      normalizeReviewRequest(fixture.expected_request)
    );
  });

  it('conforms to the slice-237 delegated child groups accepted-for-apply fixture', () => {
    const fixture = readFixture<ProjectedChildGroupsAcceptedForApplyFixture>(
      'diagnostics',
      'slice-237-delegated-child-group-accepted-for-apply',
      'delegated-child-groups-accepted-for-apply.json'
    );

    expect(
      selectProjectedChildReviewGroupsAcceptedForApply(
        fixture.groups.map((entry) => normalizeProjectedChildReviewGroup(entry)),
        fixture.family,
        fixture.decisions.map((entry) => normalizeReviewDecision(entry))
      )
    ).toEqual(
      fixture.expected_accepted_groups.map((entry) => normalizeProjectedChildReviewGroup(entry))
    );
  });

  it('conforms to the slice-240 delegated child group review-state fixture', () => {
    const fixture = readFixture<DelegatedChildGroupReviewStateFixture>(
      'diagnostics',
      'slice-240-delegated-child-group-review-state',
      'delegated-child-group-review-state.json'
    );

    expect(
      reviewProjectedChildGroups(
        fixture.groups.map((entry) => normalizeProjectedChildReviewGroup(entry)),
        fixture.family,
        fixture.decisions.map((entry) => normalizeReviewDecision(entry))
      )
    ).toEqual({
      requests: fixture.expected_state.requests.map((entry) => normalizeReviewRequest(entry)),
      acceptedGroups: fixture.expected_state.accepted_groups.map((entry) =>
        normalizeProjectedChildReviewGroup(entry)
      ),
      appliedDecisions: fixture.expected_state.applied_decisions.map((entry) =>
        normalizeReviewDecision(entry)
      ),
      diagnostics: fixture.expected_state.diagnostics.map((entry) => normalizeDiagnostic(entry))
    });
  });

  it('conforms to the slice-243 delegated child apply-plan fixture', () => {
    const fixture = readFixture<DelegatedChildApplyPlanFixture>(
      'diagnostics',
      'slice-243-delegated-child-apply-plan',
      'delegated-child-apply-plan.json'
    );

    expect(
      delegatedChildApplyPlan(
        {
          requests: fixture.review_state.requests.map((entry) => normalizeReviewRequest(entry)),
          acceptedGroups: fixture.review_state.accepted_groups.map((entry) =>
            normalizeProjectedChildReviewGroup(entry)
          ),
          appliedDecisions: fixture.review_state.applied_decisions.map((entry) =>
            normalizeReviewDecision(entry)
          ),
          diagnostics: fixture.review_state.diagnostics.map((entry) => normalizeDiagnostic(entry))
        },
        fixture.family
      )
    ).toEqual({
      entries: fixture.expected_plan.entries.map((entry) => ({
        requestId: entry.request_id,
        family: entry.family,
        delegatedGroup: normalizeProjectedChildReviewGroup(entry.delegated_group),
        decision: normalizeReviewDecision(entry.decision)
      }))
    });
  });

  it('conforms to the slice-292 delegated child nested-output resolution fixture', () => {
    const fixture = readFixture<DelegatedChildNestedOutputResolutionFixture>(
      ...diagnosticsFixturePath('delegated_child_nested_output_resolution')
    );

    const result = resolveDelegatedChildOutputs(
      fixture.operations.map((entry) => normalizeDelegatedChildOperation(entry)),
      fixture.nested_outputs.map((entry): DelegatedChildSurfaceOutput => ({
        surfaceAddress: entry.surface_address,
        output: entry.output
      })),
      {
        defaultFamily: fixture.default_family,
        requestIdPrefix: fixture.request_id_prefix
      }
    );

    expect(result).toEqual({
      ok: true,
      diagnostics: [],
      applyPlan: {
        entries: fixture.expected.apply_plan!.entries.map((entry) => ({
          requestId: entry.request_id,
          family: entry.family,
          delegatedGroup: normalizeProjectedChildReviewGroup(entry.delegated_group),
          decision: normalizeReviewDecision(entry.decision)
        }))
      },
      appliedChildren: fixture.expected.applied_children!.map((entry) => ({
        operationId: entry.operation_id,
        output: entry.output
      }))
    } satisfies DelegatedChildOutputResolution);
  });

  it('conforms to the slice-293 delegated child nested-output rejection fixture', () => {
    const fixture = readFixture<DelegatedChildNestedOutputResolutionFixture>(
      ...diagnosticsFixturePath('delegated_child_nested_output_rejection')
    );

    const result = resolveDelegatedChildOutputs(
      fixture.operations.map((entry) => normalizeDelegatedChildOperation(entry)),
      fixture.nested_outputs.map((entry): DelegatedChildSurfaceOutput => ({
        surfaceAddress: entry.surface_address,
        output: entry.output
      })),
      {
        defaultFamily: fixture.default_family,
        requestIdPrefix: fixture.request_id_prefix
      }
    );

    expect(result).toEqual({
      ok: false,
      diagnostics: fixture.expected.diagnostics.map((entry) => normalizeDiagnostic(entry))
    } satisfies DelegatedChildOutputResolution);
  });

  it('conforms to the slice-71 review state JSON roundtrip fixture', () => {
    const fixture = readFixture<ReviewStateJsonRoundtripFixture>(
      ...diagnosticsFixturePath('review_state_json_roundtrip')
    );
    const state = normalizeManifestReviewState(fixture.state as never);

    expect(JSON.parse(JSON.stringify(state))).toEqual(state);
  });

  it('conforms to the slice-72 review replay bundle JSON roundtrip fixture', () => {
    const fixture = readFixture<ReviewReplayBundleFixture>(
      ...diagnosticsFixturePath('review_replay_bundle_json_roundtrip')
    );
    const bundle = {
      replayContext: normalizeReviewReplayContext(fixture.replay_bundle.replay_context),
      decisions: fixture.replay_bundle.decisions.map((decision) =>
        normalizeReviewDecision(decision)
      )
    };

    expect(JSON.parse(JSON.stringify(bundle))).toEqual(bundle);
  });

  it('conforms to the slice-73 review state transport envelope fixture', () => {
    const fixture = readFixture<ReviewStateEnvelopeFixture>(
      ...diagnosticsFixturePath('review_state_envelope')
    );
    const state = normalizeManifestReviewState(fixture.state as never);
    const expected: ConformanceManifestReviewStateEnvelope = {
      kind: fixture.expected_envelope.kind,
      version: REVIEW_TRANSPORT_VERSION,
      state: normalizeManifestReviewState(fixture.expected_envelope.state as never)
    };

    expect(conformanceManifestReviewStateEnvelope(state)).toEqual(expected);
    expect(importConformanceManifestReviewStateEnvelope(expected)).toEqual({ state });
  });

  it('conforms to the slice-74 review replay bundle transport envelope fixture', () => {
    const fixture = readFixture<ReviewReplayBundleEnvelopeFixture>(
      ...diagnosticsFixturePath('review_replay_bundle_envelope')
    );
    const bundle = {
      replayContext: normalizeReviewReplayContext(fixture.replay_bundle.replay_context),
      decisions: fixture.replay_bundle.decisions.map((decision) =>
        normalizeReviewDecision(decision)
      )
    };
    const expected: ReviewReplayBundleEnvelope = {
      kind: fixture.expected_envelope.kind,
      version: REVIEW_TRANSPORT_VERSION,
      replayBundle: {
        replayContext: normalizeReviewReplayContext(
          fixture.expected_envelope.replay_bundle.replay_context
        ),
        decisions: fixture.expected_envelope.replay_bundle.decisions.map((decision) =>
          normalizeReviewDecision(decision)
        )
      }
    };

    expect(reviewReplayBundleEnvelope(bundle)).toEqual(expected);
    expect(importReviewReplayBundleEnvelope(expected)).toEqual({ replayBundle: bundle });
  });

  it('conforms to the slice-75 review state transport rejection fixture', () => {
    const fixture = readFixture<ReviewTransportRejectionFixture>(
      ...diagnosticsFixturePath('review_state_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(importConformanceManifestReviewStateEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-76 review replay bundle transport rejection fixture', () => {
    const fixture = readFixture<ReviewTransportRejectionFixture>(
      ...diagnosticsFixturePath('review_replay_bundle_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(importReviewReplayBundleEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-300 reviewed nested execution JSON roundtrip fixture', () => {
    const fixture = readFixture<ReviewedNestedExecutionFixture>(
      ...diagnosticsFixturePath('reviewed_nested_execution_json_roundtrip')
    );
    const execution = normalizeReviewedNestedExecution(fixture.execution);

    expect(JSON.parse(JSON.stringify(execution))).toEqual(execution);
  });

  it('conforms to the slice-301 reviewed nested execution transport envelope fixture', () => {
    const fixture = readFixture<ReviewedNestedExecutionEnvelopeFixture>(
      ...diagnosticsFixturePath('reviewed_nested_execution_envelope')
    );
    const execution = normalizeReviewedNestedExecution(fixture.execution);
    const expected: ReviewedNestedExecutionEnvelope = {
      kind: fixture.expected_envelope.kind,
      version: REVIEW_TRANSPORT_VERSION,
      execution: normalizeReviewedNestedExecution(fixture.expected_envelope.execution)
    };

    expect(reviewedNestedExecutionEnvelope(execution)).toEqual(expected);
    expect(importReviewedNestedExecutionEnvelope(expected)).toEqual({ execution });
  });

  it('conforms to the slice-302 reviewed nested execution transport rejection fixture', () => {
    const fixture = readFixture<ReviewTransportRejectionFixture>(
      ...diagnosticsFixturePath('reviewed_nested_execution_envelope_rejection')
    );

    for (const rejectionCase of fixture.cases) {
      expect(importReviewedNestedExecutionEnvelope(rejectionCase.envelope)).toEqual({
        error: rejectionCase.expected_error
      });
    }
  });

  it('conforms to the slice-303 reviewed nested execution payload fixture', () => {
    const fixture = readFixture<ReviewedNestedExecutionPayloadFixture>(
      ...diagnosticsFixturePath('reviewed_nested_execution_payload')
    );
    const source = normalizeReviewedNestedExecution({
      family: fixture.family,
      review_state: fixture.review_state,
      applied_children: fixture.applied_children
    });

    expect(
      reviewedNestedExecution(source.family, source.reviewState, source.appliedChildren)
    ).toEqual(normalizeReviewedNestedExecution(fixture.expected_execution));
  });

  it('conforms to the slice-79 explicit review replay bundle application fixture', () => {
    const fixture = readFixture<ConformanceManifestReviewStateFixture>(
      ...diagnosticsFixturePath('explicit_review_replay_bundle_application')
    );

    expect(
      reviewConformanceManifest(
        fixture.manifest,
        normalizeManifestReviewOptions(fixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeManifestReviewState(fixture.expected_state as never));
  });

  it('conforms to the slice-317 review replay bundle envelope application fixture', () => {
    const fixture = readFixture<
      ConformanceManifestReviewStateFixture & { review_replay_bundle_envelope: unknown }
    >(...diagnosticsFixturePath('review_replay_bundle_envelope_application'));

    expect(
      reviewConformanceManifestWithReplayBundleEnvelope(
        fixture.manifest,
        normalizeManifestReviewOptions(fixture.options as never),
        normalizeReviewReplayBundleEnvelope(fixture.review_replay_bundle_envelope as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeManifestReviewState(fixture.expected_state as never));
  });

  it('conforms to the slice-318 explicit review replay bundle envelope application fixture', () => {
    const fixture = readFixture<
      ConformanceManifestReviewStateFixture & { review_replay_bundle_envelope: unknown }
    >(...diagnosticsFixturePath('explicit_review_replay_bundle_envelope_application'));

    expect(
      reviewConformanceManifestWithReplayBundleEnvelope(
        fixture.manifest,
        normalizeManifestReviewOptions(fixture.options as never),
        normalizeReviewReplayBundleEnvelope(fixture.review_replay_bundle_envelope as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeManifestReviewState(fixture.expected_state as never));
  });

  it('conforms to the slice-319 review replay bundle envelope rejection fixture', () => {
    const fixture = readFixture<{
      manifest: ConformanceManifest;
      options: unknown;
      executions: Record<string, ConformanceCaseExecution>;
      cases: Array<{
        review_replay_bundle_envelope: unknown;
        expected_state: unknown;
      }>;
    }>(...diagnosticsFixturePath('review_replay_bundle_envelope_review_rejection'));

    for (const fixtureCase of fixture.cases) {
      expect(
        reviewConformanceManifestWithReplayBundleEnvelope(
          fixture.manifest,
          normalizeManifestReviewOptions(fixture.options as never),
          normalizeReviewReplayBundleEnvelope(fixtureCase.review_replay_bundle_envelope as never),
          (run) => {
            const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
            return (
              fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] }
            );
          }
        )
      ).toEqual(normalizeManifestReviewState(fixtureCase.expected_state as never));
    }
  });

  it('conforms to the slice-306 review state reviewed nested executions fixture', () => {
    const fixture = readFixture<ConformanceManifestReviewStateFixture>(
      ...diagnosticsFixturePath('review_state_reviewed_nested_executions')
    );

    expect(
      reviewConformanceManifest(
        fixture.manifest,
        normalizeManifestReviewOptions(fixture.options as never),
        (run) => {
          const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
          return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
        }
      )
    ).toEqual(normalizeManifestReviewState(fixture.expected_state as never));
  });

  it('conforms to the slice-307 review replay bundle reviewed nested execution application fixture', () => {
    const fixture = readFixture<ReviewedNestedExecutionApplicationFixture>(
      ...diagnosticsFixturePath('review_replay_bundle_reviewed_nested_execution_application')
    );
    const replayBundle = fixture.replay_bundle
      ? {
          replayContext: normalizeReviewReplayContext(fixture.replay_bundle.replay_context),
          decisions: fixture.replay_bundle.decisions.map((decision) =>
            normalizeReviewDecision(decision)
          ),
          reviewedNestedExecutions: fixture.replay_bundle.reviewed_nested_executions.map(
            (execution) => normalizeReviewedNestedExecution(execution)
          )
        }
      : undefined;

    expect(replayBundle).toBeDefined();
    expect(
      executeReviewReplayBundleReviewedNestedExecutions(replayBundle!, (execution, index) =>
        reviewedNestedExecutionCallbacks(execution, fixture.expected_results[index]!.result.output!)
      ).map((run) => ({
        execution_family: run.execution.family,
        result: run.result
      }))
    ).toEqual(
      fixture.expected_results.map((entry) => ({
        execution_family: entry.execution_family,
        result: {
          ok: entry.result.ok,
          diagnostics: entry.result.diagnostics.map((diagnostic) =>
            normalizeDiagnostic(diagnostic)
          ),
          output: entry.result.output,
          policies: entry.result.policies
        }
      }))
    );
  });

  it('conforms to the slice-308 review state reviewed nested execution application fixture', () => {
    const fixture = readFixture<ReviewedNestedExecutionApplicationFixture>(
      ...diagnosticsFixturePath('review_state_reviewed_nested_execution_application')
    );
    const reviewState = normalizeManifestReviewState(fixture.review_state as never);

    expect(
      executeReviewStateReviewedNestedExecutions(reviewState, (execution, index) =>
        reviewedNestedExecutionCallbacks(execution, fixture.expected_results[index]!.result.output!)
      ).map((run) => ({
        execution_family: run.execution.family,
        result: run.result
      }))
    ).toEqual(
      fixture.expected_results.map((entry) => ({
        execution_family: entry.execution_family,
        result: {
          ok: entry.result.ok,
          diagnostics: entry.result.diagnostics.map((diagnostic) =>
            normalizeDiagnostic(diagnostic)
          ),
          output: entry.result.output,
          policies: entry.result.policies
        }
      }))
    );
  });

  it('conforms to the slice-320 review replay bundle envelope reviewed nested execution application fixture', () => {
    const fixture = readFixture<ReviewedNestedExecutionEnvelopeApplicationFixture>(
      ...diagnosticsFixturePath(
        'review_replay_bundle_envelope_reviewed_nested_execution_application'
      )
    );

    const application = executeReviewReplayBundleEnvelopeReviewedNestedExecutions(
      normalizeReviewReplayBundleEnvelope(fixture.replay_bundle_envelope as never),
      (execution, index) =>
        reviewedNestedExecutionCallbacks(
          execution,
          fixture.expected_application.results[index]!.result.output!
        )
    );

    expect({
      diagnostics: application.diagnostics,
      results: application.results.map((run) => ({
        execution_family: run.execution.family,
        result: run.result
      }))
    }).toEqual({
      diagnostics: fixture.expected_application.diagnostics.map((entry) =>
        normalizeDiagnostic(entry)
      ),
      results: fixture.expected_application.results.map((entry) => ({
        execution_family: entry.execution_family,
        result: {
          ok: entry.result.ok,
          diagnostics: entry.result.diagnostics.map((diagnostic) =>
            normalizeDiagnostic(diagnostic)
          ),
          output: entry.result.output,
          policies: entry.result.policies
        }
      }))
    });
  });

  it('conforms to the slice-321 review state envelope reviewed nested execution application fixture', () => {
    const fixture = readFixture<ReviewedNestedExecutionEnvelopeApplicationFixture>(
      ...diagnosticsFixturePath('review_state_envelope_reviewed_nested_execution_application')
    );

    const application = executeReviewStateEnvelopeReviewedNestedExecutions(
      normalizeReviewStateEnvelope(fixture.review_state_envelope as never),
      (execution, index) =>
        reviewedNestedExecutionCallbacks(
          execution,
          fixture.expected_application.results[index]!.result.output!
        )
    );

    expect({
      diagnostics: application.diagnostics,
      results: application.results.map((run) => ({
        execution_family: run.execution.family,
        result: run.result
      }))
    }).toEqual({
      diagnostics: fixture.expected_application.diagnostics.map((entry) =>
        normalizeDiagnostic(entry)
      ),
      results: fixture.expected_application.results.map((entry) => ({
        execution_family: entry.execution_family,
        result: {
          ok: entry.result.ok,
          diagnostics: entry.result.diagnostics.map((diagnostic) =>
            normalizeDiagnostic(diagnostic)
          ),
          output: entry.result.output,
          policies: entry.result.policies
        }
      }))
    });
  });

  it('conforms to the slice-322 review replay bundle envelope reviewed nested execution rejection fixture', () => {
    const fixture = readFixture<{
      cases: Array<{
        replay_bundle_envelope: unknown;
        expected_application: ReviewedNestedExecutionEnvelopeApplicationFixture['expected_application'];
      }>;
    }>(
      ...diagnosticsFixturePath('review_replay_bundle_envelope_reviewed_nested_execution_rejection')
    );

    for (const fixtureCase of fixture.cases) {
      expect(
        executeReviewReplayBundleEnvelopeReviewedNestedExecutions(
          normalizeReviewReplayBundleEnvelope(fixtureCase.replay_bundle_envelope as never),
          () => {
            throw new Error('callbacks should not run for rejected replay bundle envelopes');
          }
        )
      ).toEqual({
        diagnostics: fixtureCase.expected_application.diagnostics.map((entry) =>
          normalizeDiagnostic(entry)
        ),
        results: []
      });
    }
  });

  it('conforms to the slice-323 review state envelope reviewed nested execution rejection fixture', () => {
    const fixture = readFixture<{
      cases: Array<{
        review_state_envelope: unknown;
        expected_application: ReviewedNestedExecutionEnvelopeApplicationFixture['expected_application'];
      }>;
    }>(...diagnosticsFixturePath('review_state_envelope_reviewed_nested_execution_rejection'));

    for (const fixtureCase of fixture.cases) {
      expect(
        executeReviewStateEnvelopeReviewedNestedExecutions(
          normalizeReviewStateEnvelope(fixtureCase.review_state_envelope as never),
          () => {
            throw new Error('callbacks should not run for rejected review state envelopes');
          }
        )
      ).toEqual({
        diagnostics: fixtureCase.expected_application.diagnostics.map((entry) =>
          normalizeDiagnostic(entry)
        ),
        results: []
      });
    }
  });

  it('conforms to the slice-324 review replay bundle envelope reviewed nested manifest application fixture', () => {
    const fixture = readFixture<ReviewedNestedManifestApplicationFixture>(
      ...diagnosticsFixturePath(
        'review_replay_bundle_envelope_reviewed_nested_manifest_application'
      )
    );

    const application = reviewAndExecuteConformanceManifestWithReplayBundleEnvelope(
      fixture.manifest,
      normalizeManifestReviewOptions(fixture.options as never),
      normalizeReviewReplayBundleEnvelope(fixture.review_replay_bundle_envelope as never),
      (run) => {
        const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
        return fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] };
      },
      (execution, index) =>
        reviewedNestedExecutionCallbacks(
          execution,
          fixture.expected_application!.results[index]!.result.output!
        )
    );

    expect({
      state: application.state,
      results: application.results.map((run) => ({
        execution_family: run.execution.family,
        result: run.result
      }))
    }).toEqual({
      state: normalizeManifestReviewState(fixture.expected_state as never),
      results: fixture.expected_application!.results.map((entry) => ({
        execution_family: entry.execution_family,
        result: {
          ok: entry.result.ok,
          diagnostics: entry.result.diagnostics.map((diagnostic) =>
            normalizeDiagnostic(diagnostic)
          ),
          output: entry.result.output,
          policies: entry.result.policies
        }
      }))
    });
  });

  it('conforms to the slice-325 review replay bundle envelope reviewed nested manifest rejection fixture', () => {
    const fixture = readFixture<ReviewedNestedManifestApplicationFixture>(
      ...diagnosticsFixturePath('review_replay_bundle_envelope_reviewed_nested_manifest_rejection')
    );

    for (const fixtureCase of fixture.cases!) {
      expect(
        reviewAndExecuteConformanceManifestWithReplayBundleEnvelope(
          fixture.manifest,
          normalizeManifestReviewOptions(fixture.options as never),
          normalizeReviewReplayBundleEnvelope(fixtureCase.review_replay_bundle_envelope as never),
          (run) => {
            const key = `${run.ref.family}:${run.ref.role}:${run.ref.case}`;
            return (
              fixture.executions[key] ?? { outcome: 'failed', messages: ['missing execution'] }
            );
          },
          () => {
            throw new Error('callbacks should not run for rejected replay bundle envelopes');
          }
        )
      ).toEqual({
        state: normalizeManifestReviewState(fixtureCase.expected_state as never),
        results: fixtureCase.expected_application.results.map((entry) => ({
          execution: {
            family: entry.execution_family,
            reviewState: {
              requests: [],
              acceptedGroups: [],
              appliedDecisions: [],
              diagnostics: []
            },
            appliedChildren: []
          },
          result: {
            ok: entry.result.ok,
            diagnostics: entry.result.diagnostics.map((diagnostic) =>
              normalizeDiagnostic(diagnostic)
            ),
            output: entry.result.output,
            policies: entry.result.policies
          }
        }))
      });
    }
  });

  it('conforms to the slice-80 explicit review decision payload validation fixture', () => {
    const fixture = readFixture<FamilyContextReviewRequestFixture>(
      ...diagnosticsFixturePath('explicit_review_decision_missing_context')
    );

    const reviewed = reviewConformanceFamilyContext(
      fixture.family,
      normalizeManifestReviewOptions(fixture.options as never)
    );

    expect(reviewed.diagnostics).toEqual([normalizeDiagnostic(fixture.expected_diagnostic)]);
    expect(reviewed.requests).toEqual([normalizeReviewRequest(fixture.expected_request)]);
    expect(reviewed.context).toBeUndefined();
  });

  it('conforms to the slice-81 explicit review decision family validation fixture', () => {
    const fixture = readFixture<FamilyContextReviewRequestFixture>(
      ...diagnosticsFixturePath('explicit_review_decision_family_mismatch')
    );

    const reviewed = reviewConformanceFamilyContext(
      fixture.family,
      normalizeManifestReviewOptions(fixture.options as never)
    );

    expect(reviewed.diagnostics).toEqual([normalizeDiagnostic(fixture.expected_diagnostic)]);
    expect(reviewed.requests).toEqual([normalizeReviewRequest(fixture.expected_request)]);
    expect(reviewed.context).toBeUndefined();
  });
});
