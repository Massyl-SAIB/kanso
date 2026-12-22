function BoardToolbar({
  searchQuery,
  onSearchChange,
  totalTasks,
  completedTasks,
  progressPercentage,
  onClearDone,
}) {
  return (
    <div className="border-b backdrop-blur-md bg-[#0C1120]/45 border-white/[0.08]">
      <div className="px-6 py-3 flex justify-between items-center gap-4">
        
        <div className="relative w-80">
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#6A7394]"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z"
            />
          </svg>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tasks..."
            aria-label="Search tasks"
            className="w-full border rounded-[12px] pl-9 pr-8 py-1.5 text-sm transition-all duration-200 focus:outline-none focus:ring-2 bg-white/[0.05] border-white/[0.10] text-[#E9EDF8] placeholder-[#6A7394] hover:border-white/[0.20] focus:border-[#7B93FF] focus:ring-[#7B93FF]/30"
          />

          {searchQuery !== '' && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer transition-colors duration-200 text-[#6A7394] hover:text-[#E9EDF8]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3.5 h-3.5"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          )}
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#9099B8]">Progress:</span>
            <span className="font-mono font-medium">
              {completedTasks} / {totalTasks} done
            </span>
            <span className="font-mono font-bold px-2.5 py-0.5 rounded-full border text-[#8FA3FF] bg-[#7B93FF]/[0.14] border-[#7B93FF]/25">
              {progressPercentage}%
            </span>
          </div>

          {completedTasks > 0 && (
            <button
              type="button"
              onClick={onClearDone}
              className="text-xs font-semibold border rounded-[12px] px-3 py-1.5 cursor-pointer transition-all duration-200 focus:outline-none focus:ring-2 text-[#9AA4C4] bg-white/[0.04] border-white/[0.12] hover:text-[#FF8A93] hover:bg-[#FF6B74]/[0.12] hover:border-[#FF6B74]/40 focus:ring-[#7B93FF]/30"
            >
              Clear Done
            </button>
          )}
        </div>
      </div>

      <div className="h-[4px] w-full overflow-hidden bg-white/[0.07]">
        <div
          style={{ width: `${progressPercentage}%` }}
          className="h-full rounded-full transition-all duration-500 bg-[linear-gradient(90deg,#3CC9E8_0%,#7B93FF_55%,#FF8FBF_100%)]"
        />
      </div>
    </div>
  );
}

export default BoardToolbar;