import TaskCard from "./TaskCard";

function Column({
  column,
  tasks,
  prevColumn,
  nextColumn,
  isFiltering,
  onEditTask,
  onDeleteTask,
  onMoveTask,
  onUpdatePriority,
}) {
  return (
    <div className="w-80 shrink-0 bg-slate-800 rounded-xl p-4 flex flex-col gap-4 border border-slate-700/60">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-slate-200 tracking-wide">
          {column.title}
        </h2>
        <span className="bg-slate-700/80 text-slate-300 text-xs font-bold px-2.5 py-0.5 rounded-full">
          {tasks.length}
        </span>
      </div>

      <div className="flex flex-col gap-3 min-h-[150px]">
        {tasks.length === 0 ? (
          <div className="flex-1 flex items-center justify-center border border-dashed border-slate-700 rounded-lg p-6 text-xs text-slate-500">
            {isFiltering ? "No matching tasks" : "No tasks yet"}
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              prevColumn={prevColumn}
              nextColumn={nextColumn}
              onEditTask={onEditTask}
              onDeleteTask={onDeleteTask}
              onMoveTask={onMoveTask}
              onUpdatePriority={onUpdatePriority}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Column;
