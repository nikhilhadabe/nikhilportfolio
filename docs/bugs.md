# Bug Tracker

## 🐛 Active Issues
- **Broken Skill Icons**: Several icons in the `skills.json` (e.g., `typescript.svg`, `graphql.svg`) are missing from the project, causing `ERR_BLOCKED_BY_ORB` errors.
- **Socket.io Client Connection**: In some environments, the WebSocket connection in the frontend might face CORS issues if not explicitly configured in `socket.ts`.

## ✅ Resolved Bugs
- **Next.js Scaffold Failure**: Resolved by manual project initialization.
- **NPM Install Peer Dependency Conflicts**: Resolved by using `--legacy-peer-deps`.
- **NPM Script Failures (`unrs-resolver`)**: Resolved by using `--ignore-scripts`.
- **Apollo Server 5 Migration**: Resolved module not found errors for `apollo-server` and `express4`.
- **Resume Persistence**: Fixed the GraphQL resolver to correctly prioritize saved skill selections in the resume view.
- **AI Backend Fallback**: Updated the OpenAI fallback model to `gpt-4o` to resolve 404 errors.
- **Timestamp Normalization**: Fixed `Date` vs `string` type mismatches across all repositories.

