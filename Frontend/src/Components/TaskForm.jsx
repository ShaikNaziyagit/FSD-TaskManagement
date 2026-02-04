import { useState } from "react";
import api from "../Services/Api";

const TaskForm = () => {
  const [title, setTitle] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    await api.post("/tasks", { title });
    window.location.reload();
  };

  return (
    <form className="task-form" onSubmit={submitHandler}>
      <input
        type="text"
        placeholder="Enter new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <button>Add Task</button>
    </form>
  );
};

export default TaskForm;