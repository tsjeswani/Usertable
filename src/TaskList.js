import React, { useState } from "react";

function TaskList() {
  const [tasks, setTasks] = useState([
    { name: "Task 1", status: "done" },
    { name: "Task 2", status: "not done" },
    { name: "Task 3", status: "done" }
  ]);

  // Toggle function
  const toggleStatus = (index) => {
    const updatedTasks = tasks.map((task, i) => {
      if (i === index) {
        return {
          ...task,
          status: task.status === "done" ? "not done" : "done"
        };
      }
      return task;
    });

    setTasks(updatedTasks);
  };

  return (
    <div>
      <h2>Employee Task Management</h2>

      <ul>
        {tasks.map((task, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            <strong>{task.name}</strong> — {task.status}
            <button 
              onClick={() => toggleStatus(index)} 
              style={{ marginLeft: "10px" }}
            >
              Toggle Status
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
