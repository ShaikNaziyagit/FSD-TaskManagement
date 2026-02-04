import { useEffect, useState } from "react";
import api from "../Services/Api";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    api.get("/tasks").then((res) => setTasks(res.data));
  }, []);

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    setTasks(tasks.filter((t) => t._id !== id));
  };

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div key={task._id} className="task-card">
          <span>{task.title}</span>
          <button onClick={() => deleteTask(task._id)}>✖</button>
        </div>
      ))}
    </div>
  );
};

export default TaskList;