# System Architecture

The AI-Powered Futuristic Portfolio Platform is built using a **Strict Layered Architecture (Clean Architecture)**. This ensures that the core business logic remains independent of the UI, database, or any external framework.

## Architecture Layers

### 1. Presentation Layer (`apps/`)
- **Frontend (`apps/frontend`)**: The visitor-facing portfolio built with Next.js 14. Uses Three.js for 3D visuals and Framer Motion for animations.
- **Admin Dashboard (`apps/admin-dashboard`)**: The CMS and control center for managing portfolio content and monitoring system telemetry.

### 2. API Layer (`services/api-gateway`)
- **Apollo GraphQL Gateway**: Acts as the single entry point for all frontend requests.
- **Validation & Auth Middleware**: Handles JWT verification and input sanitization.

### 3. Application Layer (`services/application`)
- **Smart AI Service**: Implements a high-availability AI pipeline: **Ollama (Local llama3)** -> **OpenAI (GPT-4o)** -> **Mock (Offline mode)**.
- **Persistence**: Messages are stored in MongoDB via the MessageRepository for context-aware conversations.
- **Core Services**: `ProjectService`, `BlogService`, `AIService`, `GithubService`, `ResumeService`, `AuthService`, `ContactService`, and `SocketService`.

### 4. Domain Layer (`services/domain`)
- **Entities**: Pure TypeScript interfaces representing the core data models (User, Project, Blog, etc.).
- **Repository Interfaces**: Abstract definitions for data persistence. This layer is framework-agnostic.

### 5. Data Layer (`services/data-access`)
- **Mongoose Models**: Schemas for MongoDB persistence.
- **Repository Implementations**: Concrete classes that fulfill the domain repository interfaces (e.g., `MockProjectRepository`, `BlogRepository`, `ResumeRepository`, `ContactRepository`).

## Data Flow
`UI (Next.js) -> GraphQL (Apollo) -> Services (Application) -> Domain Entities -> Repositories (Data-Access) -> MongoDB`

## Technology Stack
- **Languages**: TypeScript (Full-stack)
- **UI**: Next.js, Tailwind CSS, Framer Motion, Three.js
- **Backend API**: Apollo Server 5, GraphQL
- **Database**: MongoDB (Mongoose)
- **Real-time**: Socket.io
- **AI Engine**: Ollama (Local), OpenAI API (Fallback)
- **Containerization**: Docker & Docker Compose
