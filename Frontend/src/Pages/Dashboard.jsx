import Navbar from "../Components/Navbar";
import TaskForm from "../Components/TaskForm";
import TaskList from "../Components/TaskList";

const Dashboard = () => {
  return (
    <div className="container">
      <Navbar />
      <TaskForm />
      <TaskList />
    </div>
  );
};

export default Dashboard