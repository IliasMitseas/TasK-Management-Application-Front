import './App.css'
import { useState, useEffect } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

function App() {

    const [tasks, setTasks] = useState([])

    useEffect(() => {
        fetch('http://localhost:8080/task')
            .then(response => response.json())
            .then(data => setTasks(data))
    }, [])

    function handleTaskCreated(newTask) {
        setTasks([...tasks, newTask])
    }

    return (
        <div>
            <h1>Task Manager</h1>

            <TaskForm onTaskCreated={handleTaskCreated} />

            <h2>My Tasks</h2>

            <TaskList tasks={tasks} />
        </div>
    )
}

export default App
