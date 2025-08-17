import React from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear auth token or session
    localStorage.removeItem('token'); // optional if you're using it

    // Redirect to home or login
    navigate('/');
  };

  const handleViewUsers = () => {
    navigate('/users');
  };

  return (
    <div>
      <h1>Welcome to DashBoard</h1>
      <button onClick={handleViewUsers}>View Users</button>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;