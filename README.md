# Git Governance Pack

Reusable Git & Release Governance Policy Pack — enforceable by CI, Agent, or Hook.

## What is this?

A standalone, project-agnostic governance engine that enforces:

- Branch policy (GitFlow-lite)
- Commit convention (Conventional Commits)
- Semantic versioning
- Release pipeline (3 Gates)
- Artifact immutability
- CHANGELOG enforcement

## Installation

```bash
npm install @toyako/git-governance-pack
```

## Usage

```typescript
import { GitGovernanceRuntime } from '@toyako/git-governance-pack';

const gov = new GitGovernanceRuntime();

// Pre-commit hook
const result = gov.preCommit('main', 'feat(runtime): add feature');
if (!result.allowed) {
  console.error('Commit rejected:', result.errors);
  process.exit(1);
}

// CI Gate
const ciResult = await gov.ciPolicy('.');
if (!ciResult.passed) {
  console.error('CI failed');
  process.exit(1);
}

// Release Gate
const releaseResult = await gov.releasePolicy('.', 'v1.0.0');
if (!releaseResult.allowed) {
  console.error('Release blocked:', releaseResult.errors);
  process.exit(1);
}
```

## Components

| Component | Purpose |
|-----------|---------|
| BranchPolicyEngine | Branch protection rules |
| CommitPolicyEngine | Commit format validation |
| SemVerEngine | Auto version bump detection |
| ReleasePipelineEngine | 3 Gates (CI/Integration/Release) |
| ArtifactImmutabilityEngine | Version immutability |
| ChangelogPolicyEngine | CHANGELOG enforcement |
| GitGovernanceRuntime | Core enforcement engine |

## Enforcement Mode

```
MODE: STRICT ENFORCEMENT
DEFAULT ACTION: REJECT ON FAILURE
```

## License

MIT
