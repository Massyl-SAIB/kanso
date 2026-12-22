import TaskCard from './TaskCard';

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
  onAddSubtask,
  onToggleSubtask,
  onDeleteSubtask,
}) {
  return (
    <div className="w-80 shrink-0 rounded-[18px] p-4 flex flex-col gap-4 border backdrop-blur-md bg-white/[0.035] border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_16px_32px_-20px_rgba(0,0,0,0.7)]">
      <div className="flex items-center justify-between">
        <h2 className="font-bold tracking-[0.01em]">{column.title}</h2>
        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full border text-[#8FA3FF] bg-[#7B93FF]/[0.14] border-white/[0.08]">
          {tasks.length}
        </span>
      </div>

      <div className="flex flex-col gap-3 min-h-[150px]">
        {tasks.length === 0 ? (
          <div className="flex-1 flex items-center justify-center border border-dashed rounded-[12px] p-6 text-xs border-white/[0.14] text-[#6A7394]">
            {isFiltering ? 'No matching tasks' : 'No tasks yet'}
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
              onAddSubtask={onAddSubtask}
              onToggleSubtask={onToggleSubtask}
              onDeleteSubtask={onDeleteSubtask}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Column;