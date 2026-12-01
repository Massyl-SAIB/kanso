import { useState, useEffect } from "react";
import Header from "./components/Header";
import Column from "./components/Column";

const STORAGE_KEY = "kanso-board-tasks";
const VALID_PRIORITIES = ["low", "medium", "high"];

const COLUMNS = [
  { id: "todo", title: "To Do" },
  { id: "in-progress", title: "In Progress" },
  { id: "done", title: "Done" },
];

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem(STORAGE_KEY);
      if (!savedTasks) return [];

      const parsed = JSON.parse(savedTasks);
      if (!Array.isArray(parsed)) return [];

      return parsed.map((task) => ({
        ...task,
        priority: VALID_PRIORITIES.includes(task.priority)
          ? task.priority
          : "medium",
      }));
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore les erreurs si le stockage est plein ou bloqué par le navigateur
    }
  }, [tasks]);

  const handleAddTask = (title, priority = "medium") => {
    const newTask = {
      id: Date.now(),
      title,
      status: "todo",
      priority,
    };

    setTasks([...tasks, newTask]);
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  const handleEditTask = (taskId, newTitle) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, title: newTitle } : task,
      ),
    );
  };

  const handleMoveTask = (taskId, newStatus) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task,
      ),
    );
  };

  const handleUpdatePriority = (taskId, newPriority) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, priority: newPriority } : task,
      ),
    );
  };

  return (
    <div className="h-screen w-full bg-slate-900 text-white flex flex-col font-sans">
      <Header onAddTask={handleAddTask} />

      <main className="flex-1 overflow-x-auto p-6">
        <div className="flex gap-6 h-full items-start w-fit mx-auto">
          {COLUMNS.map((column, colIndex) => {
            const columnTasks = tasks.filter(
              (task) => task.status === column.id,
            );

            return (
              <Column
                key={column.id}
                column={column}
                tasks={columnTasks}
                prevColumn={COLUMNS[colIndex - 1]}
                nextColumn={COLUMNS[colIndex + 1]}
                onEditTask={handleEditTask}
                onDeleteTask={handleDeleteTask}
                onMoveTask={handleMoveTask}
                onUpdatePriority={handleUpdatePriority}
              />
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default App;
