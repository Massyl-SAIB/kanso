import { useState } from 'react';

function Header({ onAddTask }) {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [priority, setPriority] = useState('medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTaskTitle.trim() === '') return;

    onAddTask(newTaskTitle.trim(), priority);
    setNewTaskTitle('');
    setPriority('medium');
  };

  return (
    <header className="px-6 py-3.5 border-b backdrop-blur-lg flex justify-between items-center gap-4 bg-[#0C1120]/75 border-white/[0.08]">
      {/* Bloc Identité */}
      <div className="flex items-center gap-3.5 shrink-0">
        <svg
          viewBox="0 0 64 64"
          fill="none"
          role="img"
          aria-label="Kanso logo"
          className="h-9 w-9 shrink-0 text-[#7B93FF]"
        >
          <rect x="4" y="10" width="15" height="38" rx="3" fill="currentColor" fillOpacity="0.88" />
          <rect x="7.5" y="15" width="8" height="2.2" rx="1.1" fill="#070B1E" />

          <rect x="22" y="10" width="15" height="38" rx="3" fill="currentColor" fillOpacity="0.94" />
          <rect x="25.5" y="15" width="8" height="2.2" rx="1.1" fill="#070B1E" />

          <rect x="40" y="10" width="15" height="38" rx="3" fill="currentColor" fillOpacity="0.72" />
          <rect x="43.5" y="15" width="8" height="2.2" rx="1.1" fill="#070B1E" />

          <g transform="translate(46, 39) rotate(18)">
            <rect
              x="-8"
              y="-13"
              width="16"
              height="26"
              rx="3"
              fill="currentColor"
              stroke="#080B14"
              strokeWidth="2.5"
            />
            <rect x="-4" y="-8.5" width="8" height="2.2" rx="1.1" fill="#070B1E" />
          </g>
        </svg>

        <div className="flex flex-col leading-none">
          <h1 className="text-xl font-extrabold tracking-[0.14em] uppercase text-[#E9EDF8]">
            KANSO
          </h1>
          <span className="text-[10px] font-semibold tracking-[0.14em] uppercase mt-1 bg-[linear-gradient(90deg,#67D4EB_0%,#8FA3FF_55%,#F598C3_100%)] bg-clip-text text-transparent">
            Simplicity &amp; Flow
          </span>
        </div>

        <span className="text-xs font-mono font-semibold border px-2.5 py-0.5 rounded-full text-[#9AA4C4] bg-white/[0.06] border-white/[0.10]">
          v1.2.0
        </span>
      </div>

      {/* Formulaire d'ajout */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          placeholder="What needs to be done?"
          className="border rounded-[12px] px-4 py-2 text-sm w-64 transition-all duration-200 focus:outline-none focus:ring-2 bg-white/[0.05] border-white/[0.10] text-[#E9EDF8] placeholder-[#6A7394] hover:border-white/[0.20] focus:border-[#7B93FF] focus:ring-[#7B93FF]/30"
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          aria-label="Task priority"
          className="border rounded-[12px] px-3 py-2 text-sm cursor-pointer transition-all duration-200 focus:outline-none focus:ring-2 bg-white/[0.05] border-white/[0.10] text-[#E9EDF8] hover:border-white/[0.20] focus:border-[#7B93FF] focus:ring-[#7B93FF]/30"
        >
          <option value="low" className="bg-[#0E1426] text-[#E9EDF8]">
            Low
          </option>
          <option value="medium" className="bg-[#0E1426] text-[#E9EDF8]">
            Medium
          </option>
          <option value="high" className="bg-[#0E1426] text-[#E9EDF8]">
            High
          </option>
        </select>

        <button
          type="submit"
          className="px-4 py-2 rounded-[12px] text-sm font-semibold cursor-pointer shrink-0 transition-all duration-200 active:scale-[0.98] focus:outline-none focus:ring-2 bg-[#6B84F8] hover:bg-[#7E95FF] text-[#070B1E] border border-white/15 shadow-sm focus:ring-[#7B93FF]/40"
        >
          Add Task
        </button>
      </form>
    </header>
  );
}

export default Header;