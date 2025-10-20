import React, { useState } from "react";
import "./App.css";

function TodoApp() {
  const [task, setTask] = useState([]);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (!input.trim()) return;

    const newTask = {
      id: Date.now(),
      text: input.trim(),
      completed: false,
    }

    setTask((prev) => [...prev, newTask]);
    setInput("");
  }

  const toggleTask = (id) => {
    setTask((prev) => 
      prev.map((task) => 
      task.id === id? {...task, completed: !task.completed}: task)
    )
  }

  const removeTask = (id) => {
    setTask((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <div className="todo-app">
      <h1>My To-Do App</h1>

      <div className="add-task">
        <input type="text" 
        placeholder="needs to do" 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <ul className="task-list">
        {task.map((task) => (
          <li 
          key={task.id}
          className={`task-item ${task.completed ? "completed" : ""}`}
          >
            <input type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
              className="task-checkbox"
            />
            <span>{task.text}</span>
            <button onClick={() => removeTask(task.id)} className="remove-btn">
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}


export default TodoApp;