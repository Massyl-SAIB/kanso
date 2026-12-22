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
  onAddSubtask,
  onToggleSubtask,
  onDeleteSubtask,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [isSubtasksOpen, setIsSubtasksOpen] = useState(false);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');

  const currentPriority = PRIORITY_CONFIG[task.priority] ? task.priority : 'medium';
  const priorityStyle = PRIORITY_CONFIG[currentPriority];

  const subtasks = Array.isArray(task.subtasks) ? task.subtasks : [];
  const totalSubtasks = subtasks.length;
  const completedSubtasks = subtasks.filter((subtask) => subtask.completed).length;
  const subtaskProgress =
    totalSubtasks === 0 ? 0 : Math.round((completedSubtasks / totalSubtasks) * 100);
  const allSubtasksDone = totalSubtasks > 0 && completedSubtasks === totalSubtasks;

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

  const handleSubtaskSubmit = (e) => {
    e.preventDefault();
    if (newSubtaskTitle.trim() === '') return;

    onAddSubtask(task.id, newSubtaskTitle.trim());
    setNewSubtaskTitle('');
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
          {/* En-tête : Priorité + Actions */}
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
                type="button"
                onClick={startEditing}
                aria-label="Edit task"
                className="cursor-pointer p-1 rounded-[8px] transition-colors duration-200 text-[#9099B8] hover:text-[#8FA3FF] hover:bg-white/[0.08]"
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
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => onDeleteTask(task.id)}
                aria-label="Delete task"
                className="cursor-pointer p-1 rounded-[8px] transition-colors duration-200 text-[#9099B8] hover:text-[#FF8A93] hover:bg-[#FF6B74]/[0.15]"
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
            </div>
          </div>

          {/* Titre de la tâche */}
          <p
            onDoubleClick={startEditing}
            title="Double-click to edit"
            className="text-sm font-medium leading-relaxed break-words cursor-text"
          >
            {task.title}
          </p>

          {/* Résumé repliable des sous-tâches */}
          <div className="mt-3">
            <button
              type="button"
              onClick={() => setIsSubtasksOpen(!isSubtasksOpen)}
              aria-expanded={isSubtasksOpen}
              className={`w-full flex items-center justify-between gap-2 text-xs px-2 py-1.5 rounded-[8px] border cursor-pointer transition-colors duration-200 ${
                allSubtasksDone
                  ? 'text-[#7BE8C0] bg-[#46D9A6]/[0.10] border-[#46D9A6]/25 hover:bg-[#46D9A6]/[0.16]'
                  : 'text-[#9099B8] bg-white/[0.03] border-white/[0.06] hover:text-[#E9EDF8] hover:bg-white/[0.06]'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 font-medium">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-3.5 h-3.5 shrink-0"
                  aria-hidden="true"
                >
                  <path d="m3 17 2 2 4-4" />
                  <path d="m3 7 2 2 4-4" />
                  <path d="M13 6h8" />
                  <path d="M13 12h8" />
                  <path d="M13 18h8" />
                </svg>
                {totalSubtasks === 0 ? (
                  <span>Subtasks</span>
                ) : (
                  <span className="font-mono">
                    {completedSubtasks}/{totalSubtasks}
                  </span>
                )}
              </span>

              <div className="flex items-center gap-2">
                {totalSubtasks > 0 && (
                  <div className="w-12 h-1 rounded-full overflow-hidden bg-white/[0.10]">
                    <div
                      style={{ width: `${subtaskProgress}%` }}
                      className={`h-full rounded-full transition-all duration-300 ${
                        allSubtasksDone ? 'bg-[#46D9A6]' : 'bg-[#7B93FF]'
                      }`}
                    />
                  </div>
                )}

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                    isSubtasksOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            </button>

            {/* Liste dépliée */}
            {isSubtasksOpen && (
              <div className="mt-2 pt-2 border-t border-white/[0.06] flex flex-col gap-1.5">
                {subtasks.length > 0 && (
                  <ul className="flex flex-col gap-1">
                    {subtasks.map((subtask) => (
                      <li
                        key={subtask.id}
                        className="flex items-center justify-between gap-2 px-1.5 py-1 rounded-[6px] hover:bg-white/[0.04] transition-colors duration-150"
                      >
                        <button
                          type="button"
                          onClick={() => onToggleSubtask(task.id, subtask.id)}
                          role="checkbox"
                          aria-checked={subtask.completed}
                          className="flex items-start gap-2 flex-1 min-w-0 text-left cursor-pointer"
                        >
                          <span
                            className={`mt-0.5 w-3.5 h-3.5 shrink-0 rounded-[4px] border flex items-center justify-center transition-colors duration-150 ${
                              subtask.completed
                                ? 'bg-[#46D9A6] border-[#46D9A6] text-[#070B1E]'
                                : 'border-white/[0.25] bg-transparent'
                            }`}
                          >
                            {subtask.completed && (
                              <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="w-2.5 h-2.5"
                                aria-hidden="true"
                              >
                                <path d="M20 6 9 17l-5-5" />
                              </svg>
                            )}
                          </span>
                          <span
                            className={`text-xs leading-snug break-words ${
                              subtask.completed
                                ? 'line-through text-[#6A7394]'
                                : 'text-[#D5DCF0]'
                            }`}
                          >
                            {subtask.title}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onDeleteSubtask(task.id, subtask.id)}
                          aria-label={`Delete subtask "${subtask.title}"`}
                          className="p-0.5 rounded cursor-pointer shrink-0 transition-colors duration-150 text-[#6A7394] hover:text-[#FF8A93]"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-3 h-3"
                            aria-hidden="true"
                          >
                            <path d="M18 6 6 18" />
                            <path d="m6 6 12 12" />
                          </svg>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                <form onSubmit={handleSubtaskSubmit} className="flex items-center gap-1.5 mt-1">
                  <input
                    type="text"
                    value={newSubtaskTitle}
                    onChange={(e) => setNewSubtaskTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') {
                        setNewSubtaskTitle('');
                        setIsSubtasksOpen(false);
                      }
                    }}
                    placeholder="Add a subtask..."
                    aria-label="New subtask title"
                    className="flex-1 min-w-0 border rounded-[8px] px-2.5 py-1 text-xs transition-all duration-200 focus:outline-none focus:ring-2 bg-white/[0.04] border-white/[0.08] text-[#E9EDF8] placeholder-[#6A7394] focus:border-[#7B93FF] focus:ring-[#7B93FF]/30"
                  />
                  <button
                    type="submit"
                    aria-label="Add subtask"
                    className="p-1.5 rounded-[8px] cursor-pointer shrink-0 transition-colors duration-200 bg-white/[0.08] hover:bg-[#6B84F8] text-[#E9EDF8] hover:text-[#070B1E]"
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
                      <path d="M12 5v14" />
                      <path d="M5 12h14" />
                    </svg>
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Navigation entre colonnes */}
          <div className="flex items-center justify-between pt-2.5 mt-3 border-t border-white/[0.08]">
            {prevColumn ? (
              <button
                type="button"
                onClick={() => onMoveTask(task.id, prevColumn.id)}
                aria-label={`Move to ${prevColumn.title}`}
                className="inline-flex items-center gap-1 text-xs px-1.5 py-0.5 rounded-[8px] cursor-pointer transition-colors duration-200 text-[#9099B8] hover:text-[#E9EDF8] hover:bg-white/[0.06]"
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
                  <path d="m12 19-7-7 7-7" />
                  <path d="M19 12H5" />
                </svg>
                {prevColumn.title}
              </button>
            ) : (
              <span />
            )}

            {nextColumn ? (
              <button
                type="button"
                onClick={() => onMoveTask(task.id, nextColumn.id)}
                aria-label={`Move to ${nextColumn.title}`}
                className="inline-flex items-center gap-1 text-xs px-1.5 py-0.5 rounded-[8px] cursor-pointer transition-colors duration-200 text-[#9099B8] hover:text-[#E9EDF8] hover:bg-white/[0.06]"
              >
                {nextColumn.title}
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
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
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