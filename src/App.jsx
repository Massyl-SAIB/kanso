function App() {
  return (
    <div className="h-screen w-full bg-slate-900 text-white flex flex-col font-sans">

      <header className="p-4 border-b border-slate-700 bg-slate-900/50">
        <h1 className="text-2xl font-bold text-slate-100">Kanso</h1>
      </header>

      <main className="flex-1 overflow-x-auto p-6">
        {/* Le conteneur flex doit englober TOUTES les colonnes */}
        <div className="flex gap-6 h-full items-start">
          
          {/* ToDo */}
          <div className="w-80 shrink-0 bg-slate-800 rounded-xl p-4 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-slate-300">To Do</h2>
              <span className="bg-slate-700 text-slate-300 text-xs font-bold px-2 py-1 rounded">1</span> 
            </div>
            <div className="flex flex-col gap-3 min-h-[150px]">
              <div className="bg-slate-700 p-4 rounded-lg shadow-sm border border-slate-600 cursor-pointer hover:border-slate-500 transition-colors">
                <p className="text-sm">Set up GitHub repository</p>
              </div>
            </div>
          </div>

          {/* In Progress */}
          <div className="w-80 shrink-0 bg-slate-800 rounded-xl p-4 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-slate-300">In Progress</h2>
              <span className="bg-slate-700 text-slate-300 text-xs font-bold px-2 py-1 rounded">0</span>
            </div>
            <div className="flex flex-col gap-3 min-h-[150px]"></div>
          </div>

          {/* Done */}
          <div className="w-80 shrink-0 bg-slate-800 rounded-xl p-4 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-slate-300">Done</h2>
              <span className="bg-slate-700 text-slate-300 text-xs font-bold px-2 py-1 rounded">0</span>
            </div>
            <div className="flex flex-col gap-3 min-h-[150px]"></div>
          </div>

        </div>
      </main>

    </div>
  )
}

export default App