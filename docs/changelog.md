# Project Changelog

## [2026-03-31] - Phase 3: Core Stabilization & Visual Polish

### Added
- **Local Persistence (Mock Mode)**: Created `JsonMessageRepository` to enable chat history persistence when MongoDB is unreachable.
- **Default Technology Icons**: Generated high-quality SVG icons for Next.js, TypeScript, GraphQL, Node.js, MongoDB, and Three.js to fix broken asset errors.
- **Neural Network Effect**: Integrated a dynamic connection-line animation into the `HeroShader` for a more futuristic aesthetic.

### Changed
- **Apollo Server 5 Support**: Added `@as-integrations/express4` and `graphql-tag` to `api-gateway`.
- **System Documentation**: Created `CHANGELOG.md` and `MAINTENANCE.md` to ensure project continuity.
- **Github Service**: Enhanced repository sync to include real-time stars and fork counts.

### Fixed
- **Broken Asset Links**: Standardized all icon paths in `skills.json` and ensured icons are available in both frontend and admin public directories.
- **Resume Persistence Bug**: Fixed the `resume` resolver to correctly return only saved skills, ensuring removals persist after refresh.
- **AI Backend Fallback**: Updated fallback model to `gpt-4o` and ensured stable message persistence in local mode.


## [2026-03-31] - Phase 3.1: Artifact Cleanup & AI Connectivity

### Added
- **Clean Script**: Added `clean:all` to root `package.json` to purge stale `.js` files from `src`.

### Fixed
- **Stale JS Artifacts**: Deleted all compiled `.js` files in `src` to force `ts-node` to use the latest TypeScript source.
- **AI Model 404**: Re-verified and ensured `gpt-4o` is the active model across all services, resolving `model_not_found` errors.
- **Mongoose Timeout**: Optimized `index.ts` to strictly bypass Mongoose when MONGODB_URI is unreachable, resolving the 10s buffering timeout.
- **Streaming Context**: Fixed the AI context window logic for the "Latest at Top" chat layout.
- **Universal Persistence**: Verified that all successful AI responses are now saved to `messages.json` regardless of the AI provider used.

### Security
- **JWT Context**: Clarified that JWT verification is handled in the `api-gateway` middleware and passed to services.
