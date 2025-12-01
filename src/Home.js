import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Welcome to React Authentication Demo</h1>
      <p>This simple app demonstrates React Router authentication flow.</p>

      <Link to="/login">Go to Login</Link> <br />
      <Link to="/dashboard">Go to Dashboard</Link>
    </div>
  );
}

export default Home;
