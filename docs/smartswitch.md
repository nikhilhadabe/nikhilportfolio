# Smart Environment Switch Guide

The Antigravity Portfolio Platform features a **Smart Switch** system that allows for zero-setup local development while remaining ready for a professional production environment.

## 🛠 How it Works

The system automatically detects your environment by checking your `.env` file and the `NODE_ENV` variable.

### 🏠 Local Mode (Zero-Keys)
If no `MONGODB_URI` or `OPENAI_API_KEY` is detected (or if they remain as default placeholder values), the system enters **Local/Demo Mode**:
- **Data Layer**: Uses `MockProjectRepository` which serves static data from `services/data-access/src/mockData.ts`.
- **AI Layer**: The `AIService` returns pre-defined high-quality mock responses instead of calling the OpenAI API.
- **GitHub Layer**: Returns static contribution stats.
- **Goal**: Allows you to see the full UI/UX, animations, and transitions without any external dependencies.

### 🌐 Production Mode
When valid keys are provided in `.env`:
- **Data Layer**: Connects to the real **MongoDB** instance.
- **AI Layer**: Utilizes **GPT-4** for real-time visitor interactions and resume optimization.
- **Goal**: Full-scale professional deployment ready for public traffic.

## 🚀 Switching Modes
To switch from Local to Production:
1.  Update your `MONGODB_URI` in `.env`.
2.  Add a real `OPENAI_API_KEY`.
3.  Restart the services.

The system internally uses a **Repository Factory** pattern to swap out the data-access logic seamlessly without changing a single line of business logic in the `Application` or `Presentation` layers.
