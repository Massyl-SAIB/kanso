function BoardToolbar({
  searchQuery,
  onSearchChange,
  totalTasks,
  completedTasks,
  progressPercentage,
  onClearDone,
}) {
  const isAllDone = totalTasks > 0 && progressPercentage === 100;

  return (
    <div className="bg-slate-900/60 border-b border-slate-800">
      <div className="px-6 py-3 flex justify-between items-center gap-4">

        <div className="relative w-80">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          >
            <path
              fillRule="evenodd"
              d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z"
              clipRule="evenodd"
            />
          </svg>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tasks..."
            aria-label="Search tasks"
            className="w-full bg-slate-800/90 border border-slate-700 rounded-lg pl-9 pr-8 py-1.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
          />

          {searchQuery !== "" && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="text-slate-400 hover:text-white text-xs font-bold absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>


        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400">Progress:</span>
            <span className="font-mono text-slate-200 font-medium">
              {completedTasks} / {totalTasks} done
            </span>
            <span
              className={`font-mono font-semibold px-2 py-0.5 rounded-full border ${
                isAllDone
                  ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                  : "bg-slate-800 text-cyan-300 border-slate-700"
              }`}
            >
              {progressPercentage}%
            </span>
          </div>

          {completedTasks > 0 && (
            <button
              type="button"
              onClick={onClearDone}
              className="text-xs font-medium text-slate-300 hover:text-rose-300 bg-slate-800 hover:bg-rose-500/10 border border-slate-700 hover:border-rose-500/30 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
            >
              Clear Done
            </button>
          )}
        </div>
      </div>

      <div className="h-1 w-full bg-slate-800 overflow-hidden">
        <div
          style={{ width: `${progressPercentage}%` }}
          className={`h-full transition-all duration-300 ${
            isAllDone
              ? "bg-gradient-to-r from-emerald-500 to-teal-400"
              : "bg-gradient-to-r from-blue-500 to-cyan-400"
          }`}
        />
      </div>
    </div>
  );
}

export default BoardToolbar;
