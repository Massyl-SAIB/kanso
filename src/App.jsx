import { useState } from "react";

function App() {
    const [tasks, setTasks] = useState([
        { id: 1, title: "Set up GitHub repository", status: "done" },
        { id: 2, title: "Design static board layout", status: "done" },
        { id: 3, title: "Implement dynamic React state", status: "in-progress" },
    ]);

    const [newTaskTitle, setNewTaskTitle] = useState("");
    const [editingTaskId, setEditingTaskId] = useState(null);
    const [editingTitle, setEditingTitle] = useState("");

    const columns = [
        { id: "todo", title: "To Do" },
        { id: "in-progress", title: "In Progress" },
        { id: "done", title: "Done" },
    ];

    const handleAddTask = (e) => {
        e.preventDefault();
        if (newTaskTitle.trim() === "") return;

        const newTask = {
            id: Date.now(),
            title: newTaskTitle.trim(),
            status: "todo",
        };

        setTasks([...tasks, newTask]);
        setNewTaskTitle("");
    };

    const handleDeleteTask = (taskId) => {
        setTasks(tasks.filter((task) => task.id !== taskId));
    };

    const startEditing = (task) => {
        setEditingTaskId(task.id);
        setEditingTitle(task.title);
    };

    const cancelEditing = () => {
        setEditingTaskId(null);
        setEditingTitle("");
    };

    const handleSaveEdit = (e, taskId) => {
        e.preventDefault();
        if (editingTitle.trim() === "") {
            cancelEditing();
            return;
        }

        setTasks(
            tasks.map((task) =>
                task.id === taskId ? { ...task, title: editingTitle.trim() } : task,
            ),
        );
        cancelEditing();
    };

    const handleMoveTask = (taskId, newStatus) => {
        setTasks(
            tasks.map((task) =>
                task.id === taskId ? { ...task, status: newStatus } : task,
            ),
        );
    };

    return (
        <div className="h-screen w-full bg-slate-900 text-white flex flex-col font-sans">

            <header className="p-4 border-b border-slate-700 bg-slate-900/50 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-slate-100">Kanso</h1>

                <form onSubmit={handleAddTask} className="flex gap-2">
                    <input
                        type="text"
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        placeholder="What needs to be done?"
                        className="bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 w-64 transition-colors"
                    />
                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer"
                    >
                        Add Task
                    </button>
                </form>
            </header>

            <main className="flex-1 overflow-x-auto p-6">
                <div className="flex gap-6 h-full items-start">
                    {columns.map((column, colIndex) => {
                        const columnTasks = tasks.filter(
                            (task) => task.status === column.id,
                        );
                        const prevColumn = columns[colIndex - 1];
                        const nextColumn = columns[colIndex + 1];

                        return (
                            <div
                                key={column.id}
                                className="w-80 shrink-0 bg-slate-800 rounded-xl p-4 flex flex-col gap-4"
                            >
                                <div className="flex items-center justify-between">
                                    <h2 className="font-semibold text-slate-300">
                                        {column.title}
                                    </h2>
                                    <span className="bg-slate-700 text-slate-300 text-xs font-bold px-2 py-1 rounded">
                                        {columnTasks.length}
                                    </span>
                                </div>

                                <div className="flex flex-col gap-3 min-h-[150px]">
                                    {columnTasks.map((task) => (
                                        <div
                                            key={task.id}
                                            className="group bg-slate-700 p-4 rounded-lg shadow-sm border border-slate-600 hover:border-slate-500 transition-colors"
                                        >
                                            {editingTaskId === task.id ? (
                                                <form
                                                    onSubmit={(e) => handleSaveEdit(e, task.id)}
                                                    className="flex flex-col gap-2"
                                                >
                                                    <input
                                                        type="text"
                                                        value={editingTitle}
                                                        onChange={(e) => setEditingTitle(e.target.value)}
                                                        onKeyDown={(e) => {
                                                            if (e.key === "Escape") cancelEditing();
                                                        }}
                                                        autoFocus
                                                        className="bg-slate-800 border border-blue-500 rounded px-2 py-1 text-sm text-white focus:outline-none w-full"
                                                    />
                                                    <div className="flex justify-end gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={cancelEditing}
                                                            className="text-xs text-slate-300 hover:text-white px-2 py-1 cursor-pointer"
                                                        >
                                                            Cancel
                                                        </button>
                                                        <button
                                                            type="submit"
                                                            className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded font-medium cursor-pointer"
                                                        >
                                                            Save
                                                        </button>
                                                    </div>
                                                </form>
                                            ) : (
                                                <>
                                                    <div className="flex items-start justify-between gap-2">
                                                        <p
                                                            onDoubleClick={() => startEditing(task)}
                                                            title="Double-click to edit"
                                                            className="text-sm break-words flex-1 cursor-text"
                                                        >
                                                            {task.title}
                                                        </p>
                                                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                                                            <button
                                                                onClick={() => startEditing(task)}
                                                                aria-label="Edit task"
                                                                className="text-slate-400 hover:text-blue-400 cursor-pointer text-xs px-1"
                                                            >
                                                                ✎
                                                            </button>

                                                            <button
                                                                onClick={() => handleDeleteTask(task.id)}
                                                                aria-label="Delete task"
                                                                className="text-slate-400 hover:text-red-400 cursor-pointer text-xs font-bold px-1"
                                                            >
                                                                ✕
                                                            </button>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center justify-between pt-2 mt-3 border-t border-slate-600/50">
                                                        {prevColumn ? (
                                                            <button
                                                                onClick={() =>
                                                                    handleMoveTask(task.id, prevColumn.id)
                                                                }
                                                                aria-label={`Move to ${prevColumn.title}`}
                                                                className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
                                                            >
                                                                ← {prevColumn.title}
                                                            </button>
                                                        ) : (
                                                            <span />
                                                        )}

                                                        {nextColumn ? (
                                                            <button
                                                                onClick={() =>
                                                                    handleMoveTask(task.id, nextColumn.id)
                                                                }
                                                                aria-label={`Move to ${nextColumn.title}`}
                                                                className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
                                                            >
                                                                {nextColumn.title} →
                                                            </button>
                                                        ) : (
                                                            <span />
                                                        )}
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </main>
        </div>
    );
}

export default App;