import TaskList from "./components/TaskList.jsx";
import TaskForm from "./components/TaskForm.jsx";

function HolaMundo() {
  return (
    <main className="bg-zinc-900 h-screen">
      {/* <h1>Hello world</h1> */}
      <div className="container mx-auto ">
        <TaskForm />
        <TaskList />
      </div>
    </main>
  );
}

export default HolaMundo;
