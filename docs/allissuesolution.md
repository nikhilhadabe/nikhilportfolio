# All Issues & Solutions

## 🛠 Troubleshooting Log

### Issue 1: `npm install` fails due to `napi-postinstall`
**Problem**: The package `unrs-resolver` fails to run post-installation scripts in certain OS environments.
**Solution**: Use the `--ignore-scripts` flag during installation:
```bash
npm install --ignore-scripts --legacy-peer-deps
```

### Issue 2: ESLint version mismatch with Next.js 14
**Problem**: `eslint-config-next` expects a different ESLint version than what's provided by default in some root workspaces.
**Solution**: Force installation with:
```bash
npm install --legacy-peer-deps
```

### Issue 3: GraphQL Playground returns 404
**Problem**: The Apollo Server might not be running on the default port 4000 if `.env` PORT is set differently.
**Solution**: Verify the `PORT` in your `.env` and ensure `npm run dev:api` is running without errors.

### Issue 4: AI Chatbot "I'm currently offline"
**Problem**: The `AIService` fails if an invalid `OPENAI_API_KEY` is provided.
**Solution**: Ensure your OpenAI API key is valid and has sufficient credits.

### Issue 5: Resume Builder "TypeError: Cannot assign to read only property"
**Problem**: Direct mutation of state objects (e.g., `newExp[idx].company = val`) causes crashes because objects from Apollo are frozen.
**Solution**: Use functional state updates and deep-copy objects using spread operator: `newExp[idx] = { ...newExp[idx], company: val }`.

### Issue 6: Blog detail view not opening
**Problem**: Blog posts were rendered as simple div cards without modal logic.
**Solution**: Created a `BlogCard` component with a `framer-motion` `AnimatePresence` modal and updated `page.tsx`.

### Issue 7: Notifications bell icon not working
**Problem**: The bell icon in `TopNav` had no destination link.
**Solution**: Created `/dashboard/notifications` page and updated `DashboardLayout.tsx` to use `Link` for the bell icon.

### Issue 8: `Cannot find module 'apollo-server'`
**Problem**: Apollo Server 5 moved the Express middleware to a separate package.
**Solution**: 
1. Install `@as-integrations/express4` and `graphql-tag`.
2. Update `index.ts` to use `expressMiddleware` from `@as-integrations/express4`.
3. Update `schema.ts` to use `gql` from `graphql-tag`.

### Issue 9: `Type 'Date' is not assignable to type 'string'`
**Problem**: Repositories were assigning `new Date()` objects to entities expecting ISO strings.
**Solution**: Use `new Date().toISOString()` in all repository create and update methods to ensure strict type compliance.

