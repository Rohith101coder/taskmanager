import React, { useState } from 'react'
import NavBar from '../components/NavBar'

const TaskPage = () => {
    const[taskName,setTaskName]=useState();
    const[tasks,setTasks]=useState([]);
    const[completedtasks,setCompletedTasks]=useState([]);


    const addTask=()=>{
        if(taskName){ // optional: prevent adding empty tasks
        setTasks([...tasks, taskName]);
        setTaskName(""); // optional: clear input after adding
    }
    }

    const deleteTask = (item1) => {
    const updatedTasks = tasks.filter((item) => item !== item1);
    setTasks(updatedTasks);
}

const CompletedTasks=(ctask)=>{
    setCompletedTasks([...completedtasks,ctask]);
    setTasks(tasks.filter((item)=>item!=ctask));
}

const deleteCompletedTasks=(item1)=>{
    const updatedCompletedTasks=completedtasks.filter((item)=>item!=item1);
    setCompletedTasks(updatedCompletedTasks);
}

  return (
   <>
   <NavBar/>
   
   <div className="outerbox">
    <div className="title">
        <h2>Task</h2>
    </div>
    <div className="inputs">
        <input type='text'
        placeholder='Enter your Task'
        value={taskName}
        onChange={(e)=>setTaskName(e.target.value)}
        />
    </div>
    <div className="btn">
        <button onClick={()=>addTask()}>Add Task</button>
    </div>

    <div className="alltasks">
        <h5>Incomplete Task</h5>
        <ul>
            {tasks.map((item,index)=>{
                return(
                    <div key={index}>
                        <li>{item}</li>
                        <button onClick={()=>deleteTask(item)}>delete</button>
                        <button onClick={()=>CompletedTasks(item)}>completed</button>
                    </div>
                )
            })}
        </ul>
    </div>
    <div>
        
        <div className="compltedtasks">
            <h5>Completed Tasks</h5>
            <ul>

                 {completedtasks.map((item,index)=>{
                return(
                    <div key={index}>
                        <li>{item}</li>
                        <button onClick={()=>deleteCompletedTasks(item)}>Delete</button>
                    </div>
                )
            })}
            </ul>
           
        </div>
    </div>
   </div>
   
   
   
   </>
  )
}

export default TaskPage
