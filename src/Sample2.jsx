import React, { useState } from "react";

function Sample2() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add task
  const addTask = () => {
    if (task.trim() === "") return; // avoid empty tasks
    setTasks([...tasks, task]);
    setTask("");
  };

  // Delete single task
  const deleteTask = (indexToDelete) => {
    const updatedTasks = tasks.filter((_, index) => index !== indexToDelete);
    setTasks(updatedTasks);
  };

  // Delete all tasks
  const deleteAll = () => {
    setTasks([]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Todo List</h2>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <button onClick={addTask}>Add</button>
        <button onClick={deleteAll}>Delete All</button>
      </div>

      <ul>
        {tasks.map((t, index) => (
          <li key={index} style={{ marginTop: "10px" }}>
            {t}
            <button
              onClick={() => deleteTask(index)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sample2;