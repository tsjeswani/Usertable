import React, { useState } from "react";

function LoginStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(true); 
  // You can change this to false to test

  return (
    <div>
      <h2>Login Status</h2>

      {/* Short-circuit rendering */}
      {isLoggedIn && <p>You are logged in</p>}

      {/* Optional button to toggle login status */}
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        Toggle Login
      </button>
    </div>
  );
}

export default LoginStatus;
