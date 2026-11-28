import { useState } from "react";

function Header({ onAddTask }) {
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTaskTitle.trim() === "") return;

    onAddTask(newTaskTitle.trim());
    setNewTaskTitle("");
  };

  return (
    <header className="p-4 border-b border-slate-700 bg-slate-900/50 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-slate-100">Kanso</h1>
      <span className="text-xs font-mono font-medium bg-slate-800 text-slate-400 border border-slate-700 px-2 py-0.5 rounded-full">
            v1.0.1
      </span>

      <form onSubmit={handleSubmit} className="flex gap-2">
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
  );
}

export default Header;
