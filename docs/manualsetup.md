# 🚀 Cross-Machine Setup & Migration Guide

Use this guide to migrate the AI Portfolio Platform from one laptop to another or set it up fresh. Since the core data (MongoDB Atlas) and AI systems are cloud-based, you only need your keys to restore your entire environment.

## 🗝 The "Key" Components
Before moving machines, ensure you have these values ready from your old laptop or cloud dashboards:

1. **MongoDB Atlas Connection String**: Found in your Atlas Dashboard (Connect -> Drivers). 
2. **OpenAI API Key**: Found in your [OpenAI API Dashboard](https://platform.openai.com/api-keys) (needed for Chatbot & Resume AI).
3. **GitHub Personal Access Token**: Found in GitHub Settings -> Developer Settings -> Tokens (Classic) with `repo` scope (needed for real contribution stats).
4. **JWT Secret**: Any random secure string (needed for Admin Dashboard login).

## 🛠 Step-by-Step Migration

### 1. Repository Setup
Copy the entire `portfolio` folder to your new laptop (via Pendrive, GitHub, or AirDrop).

### 2. Environment Restoration
The `.env` file is usually ignored by Git for security. On the new laptop, create a new `.env` file in the root directory:
```bash
# Example .env configuration
MONGODB_URI=mongodb+srv://user:pass@cluster0.abc.mongodb.net/portfolio
JWT_SECRET=generate_a_random_secure_string_here
OPENAI_API_KEY=sk-xxxx...
GITHUB_TOKEN=ghp_xxxx...
PORT=4000
```
> [!IMPORTANT]
> Since you are using **MongoDB Atlas**, both laptops will sync to the EXACT SAME data. If you upload a project on Laptop A, it will instantly appear on Laptop B.

### 3. Dependency Installation
Next.js and GraphQL require local binary builds. Run this from the root:
```bash
npm install
```

### 4. Running the Ecosystem
Open three separate terminal tabs (or use Docker):

**Tab 1: API Gateway (Backend)**
```bash
cd services/api-gateway
npm run dev
```

**Tab 2: Portfolio UI (Main Site)**
```bash
cd apps/frontend
npm run dev
```

**Tab 3: Admin Dashboard (CMS)**
```bash
cd apps/admin-dashboard
npm run dev
```

> [!TIP]
> Alternatively, you can run all from the root folder using these shorthand commands:
> - `npm run dev:api`
> - `npm run dev:frontend`
> - `npm run dev:admin`

---

## 🐳 Running via Docker (Easiest)

Docker allows you to run the entire ecosystem with a single command. It handles the database, API, and frontend services in a unified container network.

### 1. Initial Requirements
- Install **Docker Desktop** from [docker.com](https://www.docker.com/).
- Ensure you have a `.env` file in the root directory (copy from `.env.example`).

### 2. Ensure Docker is Running
Docker must be active before you run any terminal commands.
- **Mac Terminal Shorthand**: 
  ```bash
  open -a Docker
  ```
  *(Wait ~1 minute for the green "Engine running" status in the bottom-left of the Docker Dashboard.)*

### 3. Start the Project (The First Time)
Run this command from the root folder:
```bash
docker-compose up --build
```
> [!NOTE]
> The **first build** takes 5–10 minutes because it has to download ~1GB of images and install dependencies for three different platforms. Subsequent starts will be almost instant thanks to Docker's cache.

### 4. Access Points
Once the logs stop scrolling rapidly, your apps are ready:
- **Main Portfolio**: [http://localhost:3000](http://localhost:3000)
- **Admin Dashboard**: [http://localhost:3001](http://localhost:3001)
- **API Playground**: [http://localhost:4000/graphql](http://localhost:4000/graphql)

### 5. Common Docker Fixes
- **"Cannot connect to Docker daemon"**: Launch the Docker Desktop app.
- **"ERESOLVE / Dependency Conflicts"**: I have already pre-configured the Dockerfiles to use `--legacy-peer-deps`, which handles the version differences automatically.
- **Stopping**: Press `Ctrl + C` in the terminal to stop the services. To remove the containers, run `docker-compose down`.
- **Data Persistence**: All your skills and projects are saved in the `data/` folder. Docker is configured to sync this folder between your computer and the container, so your data is never lost.


## 🕵️ Troubleshooting Migration
- **Port 3000/3001 in use**: Ensure no other Next.js apps are running.
- **CORS Errors**: If you change the production domain, remember to update the `cors` whitelist in `services/api-gateway/src/index.ts`.
- **Nodemon / TS-Node errors**: Ensure you have a recent version of Node (v20+).

## 📊 Access Points
- **Portfolio**: [http://localhost:3000](http://localhost:3000)
- **Admin Panel**: [http://localhost:3001](http://localhost:3001)
- **GraphQL Interactive Hub**: [http://localhost:4000/graphql](http://localhost:4000/graphql)
