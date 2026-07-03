import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Chatbot from './components/Chatbot';
import DailyReminder from './components/DailyReminder';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import HealthCalculator from './pages/HealthCalculator';
import DietPlanner from './pages/DietPlanner';
import WorkoutPlans from './pages/WorkoutPlans';
import ProgressTracker from './pages/ProgressTracker';
import Profile from './pages/Profile';
import Feedback from './pages/Feedback';
import { useAuth } from './context/AuthContext';

function App() {
  const { user } = useAuth();

  return (
    <>
      <Toaster position="top-right" toastOptions={{
        style: { background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid var(--border)' }
      }} />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/health-calculator" element={<ProtectedRoute><HealthCalculator /></ProtectedRoute>} />
        <Route path="/diet-planner" element={<ProtectedRoute><DietPlanner /></ProtectedRoute>} />
        <Route path="/workout-plans" element={<ProtectedRoute><WorkoutPlans /></ProtectedRoute>} />
        <Route path="/progress" element={<ProtectedRoute><ProgressTracker /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/feedback" element={<ProtectedRoute><Feedback /></ProtectedRoute>} />
      </Routes>
      {user && <Chatbot />}
      {user && <DailyReminder />}
    </>
  );
}

export default App;
