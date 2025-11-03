import TaskCard from "./TaskCard";
import { TaskContext } from "../context/taskContext";
import { useContext } from "react";

function TaskList() {
  const { tasks } = useContext(TaskContext);

  if (tasks.length === 0) {
    return (
      <div>
        <h1 className="text-white text-4xl font-bold text-center" >No hay tareas aun</h1>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-2 ">
      {tasks.map((task, index) => (
        <TaskCard task={task} key={index} />
      ))}
    </div>
  );
}

export default TaskList;
