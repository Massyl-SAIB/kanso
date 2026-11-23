import { useState } from "react";
function App() {
  const [tasks] = useState([
    { id: 1, title: 'Set up GitHub repository', status: 'done' },
    { id: 2, title: 'Design static board layout', status: 'done' },
    { id: 3, title: 'Implement dynamic React state', status: 'in-progress' },
    { id: 4, title: 'Create add task form', status: 'todo' },
  ]);

  const columns = [
    { id: 'todo', title: 'To Do' },
    { id: 'in-progress', title: 'In Progress' },
    { id: 'done', title: 'Done' },
  ];

  return (
    <div className="h-screen w-full bg-slate-900 text-white flex flex-col font-sans">

      <header className="p-4 border-b border-slate-700 bg-slate-900/50">
        <h1 className="text-2xl font-bold text-slate-100">Kanso</h1>
      </header>

      <main className="flex-1 overflow-x-auto p-6">
        <div className="flex gap-6 h-full items-start">
          
          {columns.map((column) => {
            const columnTasks = tasks.filter((task) => task.status === column.id);

            return(
              <div key = {column.id} className="w-80 shrink-0 bg-slate-800 rounded-xl p-4 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-slate-300">{column.title}</h2>
                  <span className="bg-slate-700 text-slate-300 text-xs font-bold px-2 py-1 rounded">{columnTasks.length}</span> 
                </div>
                <div className="flex flex-col gap-3 min-h-[150px]">
                  {columnTasks.map((task) => (
                    <div key={task.id} className="bg-slate-700 p-4 rounded-lg shadow-sm border border-slate-600 cursor-pointer hover:border-slate-500 transition-colors">
                      <p className="text-sm">{task.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  )
}

export default App