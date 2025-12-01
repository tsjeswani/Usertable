import React, { useState, useEffect } from "react";

function Stopwatch() {
  const [time, setTime] = useState(0);          // elapsed time
  const [isRunning, setIsRunning] = useState(false); 
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let interval = null;

    if (isRunning && !isPaused) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    // cleanup function
    return () => clearInterval(interval);
  }, [isRunning, isPaused]);

  // Start from 0
  const handleStart = () => {
    setTime(0);
    setIsRunning(true);
    setIsPaused(false);
  };

  // Pause only
  const handlePause = () => {
    setIsPaused(true);
  };

  // Resume from paused time
  const handleResume = () => {
    setIsPaused(false);
  };

  // Stop + reset to 0
  const handleStop = () => {
    setIsRunning(false);
    setIsPaused(false);
    setTime(0);
  };

  return (
    <div>
      <h2>Stopwatch</h2>

      <h3>{time} seconds</h3>

      <button onClick={handleStart}>Start</button>
      <button onClick={handlePause}>Pause</button>
      <button onClick={handleResume}>Resume</button>
      <button onClick={handleStop}>Stop</button>
    </div>
  );
}

export default Stopwatch;
