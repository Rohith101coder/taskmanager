import React from 'react'
import NavBar from './components/NavBar'
import './App.css'
import {Routes,Route} from 'react-router-dom'
import TaskPage from './pages/TaskPage'
import LandingPage from './pages/LandingPage'

const App = () => {
  return (
    <>
  <Routes>
    <Route path='/' element={<LandingPage/>}/>
    <Route path='/addtask' element={<TaskPage/>}/>


  </Routes>
  
    </>
  )
}

export default App
