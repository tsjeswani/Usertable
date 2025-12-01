import React from "react";
import { Navigate } from "react-router-dom";
import { isLoggedIn, logout } from "./auth";

function Dashboard() {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome! You are logged in.</p>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;
