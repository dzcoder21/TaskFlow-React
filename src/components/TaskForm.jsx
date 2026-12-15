import { useState } from "react";

function TaskForm({ onAddTask }) {
    const [task, setTask] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        if (!task.trim()) return;

        onAddTask(task.trim());
        setTask("");
    }

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="What needs to be done?"
                value={task}
                onChange={(event) => setTask(event.target.value)}
            />

            <button type="submit">+ Add Task</button>
        </form>
    );
}

export default TaskForm;