import { useState, useEffect } from 'react';
import Header from './components/Header';
import BoardToolbar from './components/BoardToolbar';
import Column from './components/Column';

const STORAGE_KEY = 'kanso-board-tasks';
const VALID_PRIORITIES = ['low', 'medium', 'high'];

const COLUMNS = [
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
];

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem(STORAGE_KEY);
      if (!savedTasks) return [];

      const parsed = JSON.parse(savedTasks);
      if (!Array.isArray(parsed)) return [];

      return parsed.map((task) => ({
        ...task,
        priority: VALID_PRIORITIES.includes(task.priority) ? task.priority : 'medium',
        subtasks: Array.isArray(task.subtasks) ? task.subtasks : [],
      }));
    } catch {
      return [];
    }
  });

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore les erreurs de stockage
    }
  }, [tasks]);

  const handleAddTask = (title, priority = 'medium') => {
    const newTask = {
      id: Date.now(),
      title,
      status: 'todo',
      priority,
      subtasks: [],
    };

    setTasks([...tasks, newTask]);
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  const handleEditTask = (taskId, newTitle) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, title: newTitle } : task
      )
    );
  };

  const handleMoveTask = (taskId, newStatus) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  };

  const handleUpdatePriority = (taskId, newPriority) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, priority: newPriority } : task
      )
    );
  };

  const handleAddSubtask = (taskId, subtaskTitle) => {
    const newSubtask = {
      id: Date.now(),
      title: subtaskTitle,
      completed: false,
    };

    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? { ...task, subtasks: [...task.subtasks, newSubtask] }
          : task
      )
    );
  };

  const handleToggleSubtask = (taskId, subtaskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              subtasks: task.subtasks.map((subtask) =>
                subtask.id === subtaskId
                  ? { ...subtask, completed: !subtask.completed }
                  : subtask
              ),
            }
          : task
      )
    );
  };

  const handleDeleteSubtask = (taskId, subtaskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              subtasks: task.subtasks.filter(
                (subtask) => subtask.id !== subtaskId
              ),
            }
          : task
      )
    );
  };

  const handleClearDone = () => {
    setTasks(tasks.filter((task) => task.status !== 'done'));
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.status === 'done').length;
  const progressPercentage =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isFiltering = normalizedQuery !== '';
  const filteredTasks = isFiltering
    ? tasks.filter((task) => task.title.toLowerCase().includes(normalizedQuery))
    : tasks;

  return (
    <div className="h-screen w-full flex flex-col font-sans tabular-nums antialiased bg-[#080B14] bg-[radial-gradient(900px_520px_at_6%_-12%,rgba(84,112,255,0.24),transparent_62%),radial-gradient(780px_480px_at_96%_-8%,rgba(255,120,170,0.13),transparent_62%)] text-[#E9EDF8]">
      <Header onAddTask={handleAddTask} />

      <BoardToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalTasks={totalTasks}
        completedTasks={completedTasks}
        progressPercentage={progressPercentage}
        onClearDone={handleClearDone}
      />

      <main className="flex-1 overflow-x-auto p-6">
        <div className="flex gap-6 h-full items-start w-fit mx-auto">
          {COLUMNS.map((column, colIndex) => {
            const columnTasks = filteredTasks.filter(
              (task) => task.status === column.id
            );

            return (
              <Column
                key={column.id}
                column={column}
                tasks={columnTasks}
                prevColumn={COLUMNS[colIndex - 1]}
                nextColumn={COLUMNS[colIndex + 1]}
                isFiltering={isFiltering}
                onEditTask={handleEditTask}
                onDeleteTask={handleDeleteTask}
                onMoveTask={handleMoveTask}
                onUpdatePriority={handleUpdatePriority}
                onAddSubtask={handleAddSubtask}
                onToggleSubtask={handleToggleSubtask}
                onDeleteSubtask={handleDeleteSubtask}
              />
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default App;