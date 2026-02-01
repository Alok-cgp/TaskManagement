# Task Master: High-Performance MERN Suite

This is a premium Task Management application built with the MERN Stack, featuring a "Mission Control" aesthetic and cloud persistence via MongoDB Atlas. Developed as part of the Global Trend internship skill assessment.

## 🚀 Core Functionalities
- **Full CRUD Operations**: Effortlessly Create, Read, Update, and Delete missions.
- **Real-time Status Tracking**: Monitor tasks through three distinct phases: `Pending`, `Doing` (In Progress), and `Done` (Completed).
- **Cloud Persistence**: Integrated with **MongoDB Atlas** for secure, 24/7 data availability.
- **Advanced Dashboard**: Live statistics counter with a 2x2 symmetrical grid layout.

## 🎨 Design & UI
- **Vibrant Aesthetic**: A high-energy Indigo-Purple-Rose gradient theme.
- **Glassmorphic Elements**: Backdrop blurs and translucent layers for a modern feel.
- **Micro-interactions**: Hover-lift effects, rotating icons, and smooth staggered entry animations.
- **Robust Input System**: Redesigned Flexbox architecture to prevent text/icon overlap and ensure perfect alignment.
- **Responsive Layout**: Fully optimized for mobile, tablet, and desktop viewing.

## � Deployment (Vercel)

This project is optimized for deployment on **Vercel**.

### 1. Backend Deployment
- Go to Vercel and import your repository.
- Set the **Root Directory** to `backend`.
- Add Environment Variables:
  - `MONGODB_URI`: Your MongoDB Atlas connection string.
  - `NODE_ENV`: `production`
- Vercel will automatically use the `vercel.json` in the backend folder.

### 2. Frontend Deployment
- Create a **new project** on Vercel and import the same repository.
- Set the **Root Directory** to `frontend`.
- Add Environment Variables:
  - `VITE_API_URL`: The URL of your deployed backend (e.g., `https://your-backend.vercel.app/api/tasks`).
- Vercel will detect the Vite project and deploy it.

---

## 🛠️ Tech Stack
- **Frontend**: React 18, Vite, Tailwind CSS v4, Lucide React (Icons), Axios.
- **Backend**: Node.js, Express, Mongoose.
- **Database**: MongoDB Atlas (Cloud).
- **Tools**: Concurrently (Dual-server execution), Nodemon (Auto-restart).

## 🏁 Setup Instructions

### 1. Environment Configuration
The backend requires a `.env` file in the `backend/` directory. Your current configuration is:
```env
PORT=5000
MONGODB_URI=mongodb+srv://alok:alok@taskmanagement.0qos8u1.mongodb.net/?appName=TaskManagement
```

### 2. Rapid Installation
Install all dependencies for both frontend and backend in one command:
```bash
npm run install-all
```

### 3. Launch the Mission Control
Start the development environment (both servers) concurrently:
```bash
npm run dev
```
- **Dashboard**: http://localhost:5173
- **API Health**: http://localhost:5000/api/tasks

## 📂 Architecture
- `/backend`: MVC pattern implementation (Models, Controllers, Routes).
- `/frontend`: Component-based React architecture with utility-first Tailwind styling.

