
import { useState } from 'react'

function TaskForm({ onTaskCreated }) {

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')

    function handleSubmit(e) {
        e.preventDefault()

        const newTask = {
            title: title,
            description: description
        }

        onTaskCreated(newTask)

        setTitle('')
        setDescription('')
    }

    return (
        <div>
            <h2>Create Task</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <textarea
                    placeholder="Task description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <button type="submit">Create Task</button>
            </form>
        </div>
    )
}

export default TaskForm
