# MongoDB Atlas Setup Guide for SHREE Portfolio

Follow these steps to set up your MongoDB Atlas database and connect it to your portfolio.

## 1. Create a Project
1. Log in to [MongoDB Atlas](https://cloud.mongodb.com/).
2. On the **Organizations** page (from your screenshot), click on the **"Portfolio"** organization name.
3. Click the **"New Project"** button (usually at the top right of the organization view).
4. Name your project (e.g., `nikhil-portfolio-db`) and click **Next**.
5. Click **Create Project**.

## 2. Deploy a Cluster (Database)
1. Inside your new project, click **"Deploy Database"**.
2. Choose the **M0 (FREE)** tier for local development/testing.
3. Choose your preferred region (e.g., AWS / Mumbai or N. Virginia).
4. Click **Create**.

## 3. Configure Security
### Database Access
1. Go to **Security > Database Access**.
2. Click **+ Add New Database User**.
3. Choose **Password** authentication.
4. Set a username (e.g., `admin`) and a **strong password**.
5. Ensure the role is set to **"Read and write to any database"**.
6. Click **Add User**. **(Save this password!)**

### Network Access
1. Go to **Security > Network Access**.
2. Click **+ Add IP Address**.
3. To allow access from anywhere (easiest for development), click **"Allow Access From Anywhere"** (this adds `0.0.0.0/0`).
4. Click **Confirm**.

## 4. Get Your Connection String
1. Go to the **Deployment > Database** tab.
2. Click the **"Connect"** button on your cluster.
3. Select **"Drivers"**.
4. Copy the connection string. It should look like this:
   `mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`

## 5. Update your `.env` File
1. Open your project's root `.env` file.
2. Replace the current `MONGODB_URI` value with your copied string.
3. **CRITICAL**: Replace `<password>` in the string with the actual password you created in Step 3.
4. Set `USE_MOCK=false`.

Example:
```env
MONGODB_URI=mongodb+srv://admin:MySecretPassword123@cluster0.abcde.mongodb.net/portfolio?retryWrites=true&w=majority
USE_MOCK=false
```

## 6. Restart Services
Once the `.env` is updated, restart your backend services so they pick up the new database connection:
```bash
# In the api-gateway directory
npm run dev
```
