import React from "react";

function Greeting() {
  const currentHour = new Date().getHours(); // get current hour
  let greetingText = "";

  if (currentHour < 12) {
    greetingText = "Good Morning";
  } else if (currentHour < 18) {
    greetingText = "Good Afternoon";
  } else {
    greetingText = "Good Evening";
  }

  return (
    <div>
      <h2>{greetingText}</h2>
    </div>
  );
}

export default Greeting;
