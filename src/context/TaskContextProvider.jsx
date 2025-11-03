import { useState, useEffect } from "react";
import { tasks as data} from '../data/tasks';
import {TaskContext} from './taskContext'


export function TaskContextProvider(props) {
  const [tasks, setTasks] = useState([]);

  function createTask(taskTitle, description) {
    const newTask = {
      id: tasks.length,
      title: taskTitle,
      description: description,
    };

    setTasks([...tasks, newTask]);
  }

  function deleteTask(taskId) {
    // const newTask = tasks.filter(task => task !== taskId)
    setTasks(tasks.filter((task) => task.id !== taskId));
  }

  useEffect(() => {
    setTasks(data);
    /* return ()=>{
    
             }
              */
  }, []);

  

  return (
    <TaskContext.Provider
      value={{
        tasks: tasks,
        createTask: createTask,
        deleteTask: deleteTask,
      }}
    >
      {props.children}
    </TaskContext.Provider>
  );
}
