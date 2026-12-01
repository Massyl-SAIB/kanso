import { useState } from "react";

const PRIORITY_CONFIG = {
  low: {
    label: "Low",
    borderClass: "border-l-emerald-500",
    badgeClass:"bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/40",
  },
  medium: {
    label: "Medium",
    borderClass: "border-l-amber-500",
    badgeClass:"bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-500/20 dark:text-amber-300 dark:border-amber-500/40",
  },
  high: {
    label: "High",
    borderClass: "border-l-rose-500",
    badgeClass:"bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-500/20 dark:text-rose-300 dark:border-rose-500/40",
  },
};

const NEXT_PRIORITY = {
  low: "medium",
  medium: "high",
  high: "low",
};

function TaskCard({
  task,
  prevColumn,
  nextColumn,
  onEditTask,
  onDeleteTask,
  onMoveTask,
  onUpdatePriority,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const currentPriority = PRIORITY_CONFIG[task.priority] ? task.priority : "medium";
  const priorityStyle = PRIORITY_CONFIG[currentPriority];

  const startEditing = () => {
    setEditTitle(task.title);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setEditTitle(task.title);
    setIsEditing(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editTitle.trim() === "") {
      cancelEditing();
      return;
    }

    onEditTask(task.id, editTitle.trim());
    setIsEditing(false);
  };

  const handleCyclePriority = () => {
    onUpdatePriority(task.id, NEXT_PRIORITY[currentPriority]);
  };

  return (
    <div
      className={`group bg-slate-700/90 p-4 rounded-lg shadow-sm border border-slate-600/80 border-l-4 ${priorityStyle.borderClass} hover:border-slate-500 transition-colors`}
    >
      {isEditing ? (
        <form onSubmit={handleSave} className="flex flex-col gap-2">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") cancelEditing();
            }}
            autoFocus
            className="bg-slate-800 border border-blue-500 rounded px-2.5 py-1.5 text-sm text-white focus:outline-none w-full"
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
              className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-2.5 py-1 rounded font-medium cursor-pointer"
            >
              Save
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <button
              type="button"
              onClick={handleCyclePriority}
              title="Click to change priority"
              aria-label={`Priority: ${priorityStyle.label}. Click to cycle priority.`}
              className={`text-[11px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded border cursor-pointer transition-opacity hover:opacity-80 ${priorityStyle.badgeClass}`}
            >
              {priorityStyle.label}
            </button>

            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
              <button
                onClick={startEditing}
                aria-label="Edit task"
                className="text-slate-400 hover:text-blue-400 cursor-pointer text-xs p-1 rounded hover:bg-slate-600/60 transition-colors"
              >
                ✎
              </button>
              <button
                onClick={() => onDeleteTask(task.id)}
                aria-label="Delete task"
                className="text-slate-400 hover:text-red-400 cursor-pointer text-xs font-bold p-1 rounded hover:bg-slate-600/60 transition-colors"
              >
                ✕
              </button>
            </div>
          </div>

          <p
            onDoubleClick={startEditing}
            title="Double-click to edit"
            className="text-sm text-slate-100 leading-relaxed break-words cursor-text"
          >
            {task.title}
          </p>

          <div className="flex items-center justify-between pt-2.5 mt-3 border-t border-slate-600/50">
            {prevColumn ? (
              <button
                onClick={() => onMoveTask(task.id, prevColumn.id)}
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
                onClick={() => onMoveTask(task.id, nextColumn.id)}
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
  );
}

export default TaskCard;
