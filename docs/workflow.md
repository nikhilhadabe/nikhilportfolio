# Development Workflow

## 🏗 Coding Standard
The project follows **Clean Architecture**. When adding a new feature, follow this order:

1.  **Define Domain Entity**: Add the type/interface in `services/domain/entities.ts`.
2.  **Define Repository Interface**: Add methods to `services/domain/repositories.ts`.
3.  **Implement Data Repository**: Create/update the Mongoose model in `services/data-access/src/models` and implement the repository in `services/data-access/src/repositories`.
4.  **Create Application Service**: Implement the business logic in `services/application/src/services`.
5.  **Expose via API**: Add the GraphQL type defs and resolvers in `services/api-gateway/src/graphql`.
6.  **Consume in UI**: Use Apollo Client to query/mutate in `apps/frontend` or `apps/admin-dashboard`.

## 🔄 AI & Real-time Workflow
- **Chatbot Logic**: The visitor sends a message through the UI Chatbot component. The `api-gateway` calls the `AIService` which uses OpenAI to generate responses based on visitor memory stored in MongoDB.
- **Telemetry**: Real-time visitor activity is broadcasted from the frontend to the `api-gateway` via Socket.io, which then updates the Admin Dashboard's activity feed.

## 🚀 Deployment Workflow (Docker)
1.  **Build**: `docker build -t portfolio-img .`
2.  **Orchestrate**: `docker-compose up -d`
3.  **Logs**: `docker-compose logs -f`
