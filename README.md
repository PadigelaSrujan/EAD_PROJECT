# 🏥 AI-Powered Personal Health Checkup System

A full-stack AI-powered personal health platform for health assessments,
progress tracking, personalized recommendations, and interactive health
guidance.

## Features

-   Secure Authentication --- JWT-based user registration, login, and
    protected access
-   Health Assessment --- Collect and evaluate user health information
    through personalized assessments
-   Personalized Dashboard --- Track health information,
    recommendations, and progress from a centralized dashboard
-   Rule-Based Recommendation Engine --- Generate personalized health
    recommendations based on assessment results
-   Diet Plans --- Provide customized diet recommendations based on user
    health data
-   Workout Recommendations --- Suggest suitable workout plans based on
    user needs
-   BMI & Health Calculators --- Calculate BMI and other health-related
    metrics
-   AI Chatbot --- Interactive chatbot for health and wellness-related
    guidance
-   Progress Tracking --- Monitor user health progress over time
-   RESTful APIs --- Structured frontend-backend communication
-   Responsive UI --- Modern and responsive interface with interactive
    charts and visualizations

## Tech Stack

  Layer                   Technologies
  ----------------------- --------------------------------
  Frontend                React, Vite, Recharts
  Backend                 Node.js, Express.js, REST APIs
  Database                MongoDB
  Authentication          JWT
  Recommendation System   Rule-Based Engine
  Visualization           Recharts

## Getting Started

### Prerequisites

-   Node.js
-   npm
-   MongoDB

### Install & Run

``` bash
# Clone the repository
git clone <your-repository-url>
cd <your-project-folder>

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Run backend
cd ../backend
npm run dev

# Run frontend in a new terminal
cd frontend
npm run dev
```

## Environment Variables

Create the required `.env` file and configure your application
credentials.

``` env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=your_backend_port
```

> Never commit `.env` files, JWT secrets, database credentials, or other
> sensitive information to GitHub.

## Project Structure

``` text
├── backend/                 # Node.js + Express backend
│   ├── controllers/        # Application business logic
│   ├── models/             # MongoDB data models
│   ├── routes/             # REST API routes
│   ├── middleware/         # Authentication middleware
│   └── server.js           # Backend entry point
│
├── frontend/                # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Application pages
│   │   └── App.jsx         # Main application component
│   └── package.json
│
└── README.md
```

## Workflow

1.  User creates an account and signs in using JWT-based authentication.
2.  User completes a personal health assessment.
3.  Health information is processed by the recommendation engine.
4.  The system generates personalized diet and workout recommendations.
5.  BMI and health calculators provide additional health metrics.
6.  Users view their results and progress through the personalized
    dashboard.
7.  Recharts provides interactive visualizations for progress tracking.
8.  The AI chatbot provides interactive health and wellness guidance.

## Core Modules

-   User Authentication
-   Health Assessment
-   Recommendation Engine
-   Diet Planning
-   Workout Recommendations
-   BMI & Health Calculators
-   AI Chatbot
-   Progress Tracking
-   Personalized Dashboard

## Author

**Padigela Srujan**
