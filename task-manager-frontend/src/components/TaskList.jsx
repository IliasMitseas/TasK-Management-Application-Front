function TaskList({ tasks }) {
    return (
        <div>
            {tasks.map((task) => (
                <div className="task-card" key={task.id}>
                    <p><strong>Title:</strong> {task.title}</p>
                    <p><strong>Description:</strong> {task.description}</p>
                </div>
            ))}
        </div>
    )
}

export default TaskList