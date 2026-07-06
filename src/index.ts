/**
 * Git Governance Runtime v2.0
 * 
 * 从"Git规范文档" → "Git Governance Runtime（可被CI/Agent/Hook执行的策略引擎）"
 * 
 * MODE: STRICT ENFORCEMENT
 * DEFAULT ACTION: REJECT ON FAILURE
 */

// 1. Branch Policy
export {
  BranchType,
  BranchPolicy,
  BranchPolicyEngine
} from "./GitGovernanceRuntime";

// 2. Commit Policy
export {
  CommitType,
  CommitValidation,
  CommitPolicyEngine
} from "./GitGovernanceRuntime";

// 3. Semantic Versioning Engine
export {
  VersionBump,
  VersionSuggestion,
  SemVerEngine
} from "./GitGovernanceRuntime";

// 4. Release Pipeline
export {
  GateType,
  GateResult,
  ReleasePipelineEngine
} from "./GitGovernanceRuntime";

// 5. Release Artifact Immutability
export {
  ReleaseArtifact,
  ArtifactImmutabilityEngine
} from "./GitGovernanceRuntime";

// 6. CHANGELOG Policy
export {
  ChangelogEntry,
  ChangelogPolicyEngine
} from "./GitGovernanceRuntime";

// 7. Git Governance Runtime
export {
  GitGovernanceRuntime
} from "./GitGovernanceRuntime";
