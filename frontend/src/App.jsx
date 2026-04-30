import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetails';
import MyTasks from './pages/MyTasks';
import Navbar from './components/Navbar';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setIsLoggedIn(true);
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <Router>
      {isLoggedIn && <Navbar user={user} onLogout={handleLogout} />}
      <Routes>
        <Route path="/login" element={!isLoggedIn ? <Login onLogin={(u) => { setUser(u); setIsLoggedIn(true); }} /> : <Navigate to="/dashboard" />} />
        <Route path="/signup" element={!isLoggedIn ? <Signup onSignup={(u) => { setUser(u); setIsLoggedIn(true); }} /> : <Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={isLoggedIn ? <Dashboard user={user} /> : <Navigate to="/login" />} />
        <Route path="/projects" element={isLoggedIn ? <Projects user={user} /> : <Navigate to="/login" />} />
        <Route path="/project/:id" element={isLoggedIn ? <ProjectDetail user={user} /> : <Navigate to="/login" />} />
        <Route path="/my-tasks" element={isLoggedIn ? <MyTasks user={user} /> : <Navigate to="/login" />} />
        <Route path="/" element={<Navigate to={isLoggedIn ? "/dashboard" : "/login"} />} />
      </Routes>
    </Router>
  );
}

export default App;
