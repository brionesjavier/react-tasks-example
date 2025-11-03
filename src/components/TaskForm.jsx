import { useState ,useContext} from "react";
import {TaskContext} from "../context/taskContext"

function TaskForm(){
    const {createTask} = useContext(TaskContext)
    

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const handleSubmit =(e)=>{
        e.preventDefault();
        if (title.trim() === ""|| description.trim === "") return alert("Hay campos vacios");
      
        createTask(title,description)
        setTitle("");
        setDescription("")
    }

    return (
        <div className="max-w-md mx-auto">
            <form onSubmit={handleSubmit} className="bg-slate-800 p-10 mb-4">
                <h1 className="text-2xl font-bold text-white mb-3">Crea tu tarea</h1>
            <input 
            value={title}
            onChange={(event)=>(setTitle(event.target.value),console.log("escribiendo titulo"))}
            placeholder="Escriba una tarea"
            className="bg-slate-300 p-3 w-full mb-2"
            autoFocus
            />
            <textarea
            placeholder="Escriba una descripcion"
            onChange={(event)=>(setDescription(event.target.value),console.log("escribiendo descripcion"))}
            className="bg-slate-300 p-3 w-full mb-2"
            value={description}
            />
            <button
            className="bg-indigo-500 text-white"
            >
                Guardar
            </button>
        </form>
        </div>
    )

}

export default TaskForm

