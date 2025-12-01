import React from 'react'
import Login from './Login/log'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProjectThree from './project/project2';
import "./App.css";
import backgroundImage from './assets/background.png'

const App = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
    <ProjectThree />
  </div>
  )
}

export default App
 