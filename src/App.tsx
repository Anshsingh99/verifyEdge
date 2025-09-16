import './App.css'
import { Routes, Route, Navigate } from "react-router-dom";
import LandingPage from './LandingPage'
import StudentDashboard from './StudentDashboard'
import AdminDashboard from './AdminDashboard'
import AuthPage from './AuthPage';
function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/student/dashboard" element={<StudentDashboard />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}

export default App
