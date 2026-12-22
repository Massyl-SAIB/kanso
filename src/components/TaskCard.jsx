import { useState } from 'react';

const PRIORITY_CONFIG = {
  low: {
    label: 'Low',
    border: 'border-l-[#46D9A6]',
    badge: 'text-[#7BE8C0] bg-[#46D9A6]/[0.14] border-[#46D9A6]/30',
  },
  medium: {
    label: 'Medium',
    border: 'border-l-[#FFC247]',
    badge: 'text-[#FFD278] bg-[#FFC247]/[0.15] border-[#FFC247]/30',
  },
  high: {
    label: 'High',
    border: 'border-l-[#FF6B74]',
    badge: 'text-[#FF9AA0] bg-[#FF6B74]/[0.15] border-[#FF6B74]/30',
  },
};

const NEXT_PRIORITY = {
  low: 'medium',
  medium: 'high',
  high: 'low',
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

  const currentPriority = PRIORITY_CONFIG[task.priority] ? task.priority : 'medium';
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
    if (editTitle.trim() === '') {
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
      className={`group p-4 rounded-[12px] border border-l-[3px] ${priorityStyle.border} transition-all duration-200 hover:-translate-y-0.5 bg-white/[0.06] hover:bg-white/[0.09] border-white/[0.08] hover:border-[#7B93FF]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_6px_16px_-6px_rgba(0,0,0,0.5)]`}
    >
      {isEditing ? (
        <form onSubmit={handleSave} className="flex flex-col gap-2">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') cancelEditing();
            }}
            autoFocus
            className="border rounded-[10px] px-2.5 py-1.5 text-sm w-full transition-all duration-200 focus:outline-none focus:ring-2 bg-white/[0.05] border-white/[0.12] text-[#E9EDF8] focus:border-[#7B93FF] focus:ring-[#7B93FF]/30"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={cancelEditing}
              className="text-xs font-semibold px-2.5 py-1 rounded-[10px] border cursor-pointer transition-colors duration-200 text-[#9099B8] border-white/[0.12] hover:text-[#E9EDF8] hover:bg-white/[0.06]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="text-xs font-semibold px-2.5 py-1 rounded-[10px] cursor-pointer transition-colors duration-200 bg-[#6B84F8] hover:bg-[#7E95FF] text-[#070B1E]"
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
              className={`inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wide uppercase px-2.5 py-0.5 rounded-full border cursor-pointer transition-opacity duration-200 hover:opacity-85 ${priorityStyle.badge}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              {priorityStyle.label}
            </button>

            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 shrink-0">
              <button
                onClick={startEditing}
                aria-label="Edit task"
                className="cursor-pointer text-xs p-1 rounded-[8px] transition-colors duration-200 text-[#9099B8] hover:text-[#8FA3FF] hover:bg-white/[0.08]"
              >
                ✎
              </button>
              <button
                onClick={() => onDeleteTask(task.id)}
                aria-label="Delete task"
                className="cursor-pointer text-xs font-bold p-1 rounded-[8px] transition-colors duration-200 text-[#9099B8] hover:text-[#FF8A93] hover:bg-[#FF6B74]/[0.15]"
              >
                ✕
              </button>
            </div>
          </div>

          <p
            onDoubleClick={startEditing}
            title="Double-click to edit"
            className="text-sm font-medium leading-relaxed break-words cursor-text"
          >
            {task.title}
          </p>

          <div className="flex items-center justify-between pt-2.5 mt-3 border-t border-white/[0.08]">
            {prevColumn ? (
              <button
                onClick={() => onMoveTask(task.id, prevColumn.id)}
                aria-label={`Move to ${prevColumn.title}`}
                className="text-xs px-1.5 py-0.5 rounded-[8px] cursor-pointer transition-colors duration-200 text-[#9099B8] hover:text-[#E9EDF8] hover:bg-white/[0.06]"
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
                className="text-xs px-1.5 py-0.5 rounded-[8px] cursor-pointer transition-colors duration-200 text-[#9099B8] hover:text-[#E9EDF8] hover:bg-white/[0.06]"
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