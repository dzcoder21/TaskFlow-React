import { useState } from "react";

import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import FilterButtons from "./components/FilterButtons";
import TaskList from "./components/TaskList";

import "./App.css";

function App() {
    const [tasks, setTasks] = useState([]);
    const [currentFilter, setCurrentFilter] = useState("all");

    // Add task
    function addTask(title) {
        const newTask = {
            id: Date.now(),
            title: title,
            completed: false
        };

        setTasks((previousTasks) => [...previousTasks, newTask]);
    }

    // Delete task
    function deleteTask(id) {
        setTasks((previousTasks) =>
            previousTasks.filter((task) => task.id !== id)
        );
    }

    // Complete task
    function toggleTask(id) {
        setTasks((previousTasks) =>
            previousTasks.map((task) =>
                task.id === id
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    }

    // Filter tasks
    const filteredTasks = tasks.filter((task) => {
        if (currentFilter === "active") return !task.completed;

        if (currentFilter === "completed") return task.completed;

        return true;
    });

    const remainingTasks = tasks.filter(
        (task) => !task.completed
    ).length;

    return (
        <main className="app-container">
            <Header />

            <section className="task-panel">
                <TaskForm onAddTask={addTask} />

                <div className="task-summary">
                    <h2>My Tasks</h2>
                    <p>{remainingTasks} tasks remaining</p>
                </div>

                <FilterButtons
                    currentFilter={currentFilter}
                    onFilterChange={setCurrentFilter}
                />

                <TaskList
                    tasks={filteredTasks}
                    onToggle={toggleTask}
                    onDelete={deleteTask}
                />
            </section>

            <footer>
                TaskFlow React Edition © 2026
            </footer>
        </main>
    );
}

export default App;