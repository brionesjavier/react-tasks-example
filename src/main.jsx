import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {TaskContext}from './context/taskContext'
import { TaskContextProvider } from './context/TaskContextProvider.jsx'

import App from './App.jsx'
import './index.css' 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TaskContextProvider>
      <App />
    </TaskContextProvider>
  </StrictMode>,
)
