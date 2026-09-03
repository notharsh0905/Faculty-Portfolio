# Rule 09: Git Discipline & Version Control Standards

## 1. Commit Philosophy: Meaningful Atomic Progression
Git history is a permanent engineering ledger. Every commit must represent a coherent, verifiable, and atomic step in the project's evolution.

- **Never create empty commits** (`git commit --allow-empty`).
- **Never create fake micro-commits** merely to artificially inflate commit metrics.
- **Never bundle unrelated features, fixes, or documentation** into a single monolithic commit.
- **Never run blind staging** (`git add .`) when unrelated working-tree modifications exist.
- **Never push to remote repositories** unless explicitly instructed by the user.

---

## 2. Standard Atomic Workflow
After completing every meaningful development or engineering step:
1. **Inspect Diff**: Review modified files using `git status` and `git diff` to verify exact changes.
2. **Validate**: Ensure there are no syntax errors, lint failures, broken references, or unapproved temporary logs.
3. **Stage Atomically**: Use selective staging (`git add <specific-file-path>`) for only the files relevant to the completed task.
4. **Commit with Conventional Messages**: Craft an accurate, concise Conventional Commit message.

---

## 3. Conventional Commit Format
All commit messages must follow the Conventional Commits specification:
```
<type>(<optional-scope>): <imperative-description>
```

### Approved Types & Examples:
- `feat`: A new user-facing feature, section, or capability.
  - *Example*: `feat(research): add solar fault detection interactive module`
  - *Example*: `feat(design): implement dark and light hybrid theme tokens`
- `fix`: A bug fix in layout, functionality, or logic.
  - *Example*: `fix(navigation): resolve mobile menu backdrop blur glitch`
- `perf`: A code change that improves performance.
  - *Example*: `perf(3d): throttle solar simulation rendering when offscreen`
- `a11y`: Accessibility improvements.
  - *Example*: `a11y(contrast): elevate archival light mode border contrast to 3:1`
- `security`: Security or privacy hardening.
  - *Example*: `security(contact): add honeypot spam protection to inquiry modal`
- `docs`: Documentation updates.
  - *Example*: `docs(prd): update research pillar state to pending verification`
- `chore`: Tooling, configs, or project scaffolding.
  - *Example*: `chore(git): establish sensible gitignore for node and OS files`

---

## 4. Protected Assets & Secrets
Never commit:
- `.env`, `.env.*` files
- Private API credentials, tokens, or private SSH keys
- Unverified PII (personal telephone numbers, residential address, DOB)
- Operating system files (`.DS_Store`, `Thumbs.db`)
