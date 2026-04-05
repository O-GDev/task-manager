import React, { useEffect, useState } from "react";
import styles from "./taskManager.module.css"
import {mockTaskManager} from "./mockTaskManager"
const TaskManager =()=>{
  const [tasks, setTasks] = useState([])
    const [newTask, setNewTask] = useState("")
    const [searchTaskText, setSearchTaskText] = useState("")

    const handleSubmit =(e)=>{
        e.preventDefault();
        if(!newTask.trim()) return;
        setTasks((prev) => [...prev,newTask])
        setNewTask("")
    }

    function deleteTask(taskToDelete){
        setTasks(tasks.filter((task)=>(task!==taskToDelete)))
    }

    const filteredTasks = tasks.filter((task) =>
    task.toLowerCase().includes(searchTaskText.toLowerCase())
)


    
    useEffect(() =>{
    async function fetchTask() {
        try{
            const data = await mockTaskManager()
            console.log(data)
            setTasks(data)
        }catch(error){
            console.log(error)
        }
        
    }
    fetchTask()
}, [])
  
    return(
          <div className="mainContainer">
             <div className={styles.wrapper}>
        <header>
            <div className={styles.pageBanner}>
                <h1 className={styles.title}>Task Manager</h1>

                <form className={styles.searchTasks}>
                    <input value={searchTaskText} onChange={(e)=>setSearchTaskText(e.target.value)} type={styles.text} placeholder="Search tasks..." />
                </form>
            </div>
        </header>

        <div className={styles.taskList}>
            <h2 className={styles.title}>Add Tasks To CarryOut</h2>
            <ul>
                  {filteredTasks.map((task, index)=>(
                          <li key={index}>
                <span className={styles.name}>{task}</span>
                <span onClick={()=>deleteTask(task)} className={styles.delete}>delete</span>
                    </li>
                  ))}

            {/* <li>
                <span className={styles.name}>Practice DOM Manipulation</span>
                <span className={styles.delete}>delete</span>
            </li>
            <li>
                <span className={styles.name}>Build a mini project</span>
                <span className={styles.delete}>delete</span>
            </li>
            <li>
                <span className={styles.name}>Revise CSS Flexbox</span>
                <span className={styles.delete}>delete</span>
            </li> */}
            </ul>
        </div>

        <form onSubmit={handleSubmit} className={styles.addTask}>
            <input type="text" value={newTask} onChange={(e)=>{setNewTask(e.target.value)}} placeholder="Add a task..." />
            <button>Add</button>
        </form>

    </div>
          </div>
    )


}

export default TaskManager;