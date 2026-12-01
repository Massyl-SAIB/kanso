import { useState } from "react";

function Header({ onAddTask }) {
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [priority, setPriority] = useState("medium");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTaskTitle.trim() === "") return;

    onAddTask(newTaskTitle.trim(), priority);
    setNewTaskTitle("");
    setPriority("medium");
  };

  return (
    <header className="px-6 py-3.5 border-b border-slate-800 bg-slate-900/80 flex flex-wrap justify-between items-center gap-4">
      <div className="flex items-center gap-3.5 shrink-0">
        <img
          src="/images/favicon.svg"
          alt="Kanso logo"
          className="h-9 w-9 shrink-0"
        />

        <div className="flex flex-col leading-none">
          <h1 className="text-xl font-bold tracking-[0.18em] text-white uppercase">
            KANSO
          </h1>
          <span className="text-[10px] font-medium tracking-[0.22em] text-slate-400 uppercase mt-1">
            Simplicity &amp; Flow
          </span>
        </div>

        <span className="text-xs font-mono font-medium bg-slate-800 text-slate-400 border border-slate-700 px-2.5 py-0.5 rounded-full">
          v1.2.0
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 w-full sm:w-auto"
      >
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          placeholder="What needs to be done?"
          className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 flex-1 sm:w-64 transition-colors"
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          aria-label="Task priority"
          className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer shrink-0"
        >
          Add Task
        </button>
      </form>
    </header>
  );
}

export default Header;
