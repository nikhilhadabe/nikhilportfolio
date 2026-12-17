# API & Security Keys Guide

Follow these steps to generate the remaining keys for your **NIKHIL PORTFOLIO**.

## 1. OpenAI API Key (AI Chatbot & Resume Builder)
OpenAI is **not completely free**, but new accounts often receive **$5.00 in free credits** (valid for 3 months). After that, it is "pay-as-you-go" (very cheap for personal use).

### Step-by-Step:
1. Go to [OpenAI Platform](https://platform.openai.com/).
2. Sign up or Log in.
3. Click on **"API Keys"** in the left sidebar (under "Product").
4. Click **"+ Create new secret key"**.
5. Give it a name like `Portfolio_Key`.
6. **Copy the key immediately** (You won't see it again!).
7. Paste it into your `.env` file:
   ```env
   OPENAI_API_KEY=sk-proj-your-key-here
   ```

---

## 2. GitHub Personal Access Token (Contribution Graph)
This is **100% Free** and prevents your portfolio from being "Rate Limited" by GitHub.

### Step-by-Step:
1. Log in to your [GitHub Account](https://github.com/).
2. Click your profile picture (top right) > **Settings**.
3. Scroll down on the left sidebar to **Developer settings**.
4. Click **Personal access tokens** > **Tokens (classic)**.
5. Click **Generate new token** > **Generate new token (classic)**.
6. Name it `Portfolio_Graph`.
7. **Select Scopes**: Only check the box `read:user` (this is safe).
8. Scroll to the bottom and click **Generate token**.
9. **Copy the token**.
10. Add it to your `.env` file:
    ```env
    GITHUB_TOKEN=ghp_your-token-here
    ```

---

## 3. JWT Secret (Security)
I have already generated a secure, random **JWT_SECRET** and added it to your `.env` file. You don't need to do anything here!

---

## 4. Admin Credentials
Don't forget to change these in your `.env` so you can log in:
```env
ADMIN_EMAIL=your@email.com
ADMIN_PASSWORD=your-secret-password-here
```
