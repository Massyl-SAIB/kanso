import { useState } from "react";

function TaskCard({
  task,
  prevColumn,
  nextColumn,
  onEditTask,
  onDeleteTask,
  onMoveTask,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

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

  return (
    <div className="group bg-slate-700 p-4 rounded-lg shadow-sm border border-slate-600 hover:border-slate-500 transition-colors">
      {isEditing ? (
        /* Mode Édition */
        <form onSubmit={handleSave} className="flex flex-col gap-2">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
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
        /* Mode Affichage normal */
        <>
          <div className="flex items-start justify-between gap-2">
            <p
              onDoubleClick={startEditing}
              title="Double-click to edit"
              className="text-sm break-words flex-1 cursor-text"
            >
              {task.title}
            </p>
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
              <button
                onClick={startEditing}
                aria-label="Edit task"
                className="text-slate-400 hover:text-blue-400 cursor-pointer text-xs px-1"
              >
                ✎
              </button>
              <button
                onClick={() => onDeleteTask(task.id)}
                aria-label="Delete task"
                className="text-slate-400 hover:text-red-400 cursor-pointer text-xs font-bold px-1"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Boutons de déplacement entre colonnes */}
          <div className="flex items-center justify-between pt-2 mt-3 border-t border-slate-600/50">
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
