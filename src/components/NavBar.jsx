import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <>
    <div className="outer">
        <div className="title">
            <h1>Task Manager</h1>
        </div>
        <div className="task">
            <Link to='/addtask'>
              <h4>AddTask</h4>
            </Link>
          
            <h4>ViewTask</h4>
        </div>
    </div>
    
    
    
    
    
    </>
  )
}

export default NavBar
