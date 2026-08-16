# 🚀 CareerPilot AI

> An AI-powered career preparation platform designed to help users analyze their resumes and prepare for their career journey.

## 📌 About the Project

**CareerPilot AI** is a web-based career preparation platform that combines a modern user interface with AI-powered resume analysis.

The project was developed as an internship project to explore how **Artificial Intelligence can be integrated into a practical career-support application**.

The platform allows users to create an account, upload their resume, and receive AI-powered analysis and scoring to help identify areas for improvement.

## ✨ Features

* 🔐 User registration and login
* 📄 Resume upload and PDF processing
* 🤖 AI-powered resume analysis
* 📊 Resume scoring and feedback
* 🧭 Career-focused dashboard
* 🎨 Modern and responsive user interface
* 🌙 Dark/light theme support
* 🔗 Frontend and backend API integration

## 🛠️ Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS
* JavaScript

### Backend

* FastAPI
* Python
* SQLAlchemy
* Pydantic

### Database

* PostgreSQL

### AI

* Google Gemini API

### Tools

* Visual Studio Code
* Git & GitHub
* pgAdmin

## 🏗️ Project Structure

```text
CareerPilot-AI/
│
├── backend/
│   ├── routes/
│   │   ├── ai.py
│   │   ├── resume.py
│   │   └── users.py
│   │
│   ├── services/
│   │   ├── gemini_service.py
│   │   └── pdf_service.py
│   │
│   ├── auth.py
│   ├── database.py
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── lib/
│   │   ├── pages/
│   │   └── styles/
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## ⚙️ How It Works

```text
User
  ↓
Frontend (React + Vite)
  ↓
FastAPI Backend
  ↓
Resume Processing
  ↓
Gemini AI Analysis
  ↓
Score & Feedback
  ↓
Career Dashboard
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/SnehaShree1483/CareerPilot-AI.git
cd CareerPilot-AI
```

### 2. Backend Setup

Navigate to the backend:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file and add your required environment variables.

Then start the FastAPI server:

```bash
uvicorn main:app --reload
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will then be available through the local Vite development server.

## 🔐 Environment Variables

API keys, database credentials, and other sensitive information should be stored in `.env` files.

**Never commit your `.env` file to GitHub.**

## 🔮 Future Enhancements

Some planned enhancements include:

* 🎯 Personalized career recommendations
* 💼 Job-role matching
* 📚 AI-powered interview preparation
* 📝 Resume improvement suggestions
* 🧠 RAG-based career knowledge assistant
* 📈 More detailed career analytics
* ☁️ Cloud deployment

## 🎓 Project Purpose

CareerPilot AI was developed as a practical project to gain hands-on experience in:

* Full-stack web development
* REST API development
* Database integration
* AI API integration
* Authentication
* Git and GitHub
* Building a real-world software project

## 👩🏻‍💻 Author

**Sneha Shree**

GitHub: [@SnehaShree1483](https://github.com/SnehaShree1483)

---

⭐ If you find this project interesting, feel free to explore the repository!
