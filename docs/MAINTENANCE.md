# Project Maintenance & Documentation Rule

## 🛂 The Documentation Sync Rule
To prevent documentation drift and ensure every feature is correctly understood by future developers (and AI agents), follow this rule:

### 1. After every significant change:
- **Code Change**: If a logical, UI, or configuration change is made.
- **Bug Fix**: If an issue is resolved.
- **Tech Update**: If any new dependency is added.

### 2. Update the corresponding Documentation:
- **`docs/changelog.md`**: Add a new entry detailing what was added, changed, or fixed.
- **`docs/allissuesolution.md`**: If a troubleshooting step was discovered, record it.
- **`docs/bugs.md`**: Mark resolved bugs as fixed.

### 3. Verification:
- Always run `npm run build:all` (or relevant build commands) to ensure documentation matches the working state.

---
**Why this matters**: This project uses a complex layered architecture and a "Smart AI" backend. Without updated documentation, future maintenance becomes extremely slow and error-prone.
