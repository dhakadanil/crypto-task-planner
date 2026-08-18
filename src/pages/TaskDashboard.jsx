import React, { useReducer, useContext, useState, useEffect } from "react";
import { taskReducer, initialState ,ACTION_TYPES} from "./taskReducer";
import { ThemeContext } from "../context/ThemeContext";

function TaskDashboard() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [taskText, setTaskText] = useState("");
  const [taskCost, setTaskCost] = useState("");
  const [EditTaskId , setEditTaskId] = useState(null)
  const [tasks, dispatch] = useReducer(taskReducer, initialState, () => {
    try {
      const savedTasks = localStorage.getItem('app-tasks');
      return savedTasks ? JSON.parse(savedTasks) : initialState;
    } catch (error) {
      return initialState;
    }
  });

  // add and edit logic
  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskText.trim()) return;
   
    if(EditTaskId){
     dispatch({
      type: ACTION_TYPES.EDIT_TASK, // dhyan dein yahan K small hona chahiye
      payload: {
        id: EditTaskId,
        text: taskText,
        cost: parseFloat(taskCost) || 0
      }
    });
      setEditTaskId(null)
    }else{
        dispatch({
      type: ACTION_TYPES.ADD_TASK,
      payload: {
        text: taskText,
        cost: parseFloat(taskCost) || 0
      }
    });
  }
    setTaskText("");
    setTaskCost("");
  };


  
  const handletaskdelete = (taskId) => {
    dispatch({
      type: ACTION_TYPES.DELETE_TASK,
      payload: taskId
    });
  };

  const handleToggleTask = (taskId) => {
    dispatch({
      type: ACTION_TYPES.TOGGLE_TASK,
      payload: taskId
    });
  };

  // localstorage pr data save setItem and data read ya show ke liye getItem
  useEffect(() => {
    localStorage.setItem('app-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const [cryptoPrices ,setcryptoPrices] = useState({
    BTC:64250.00,
    ETH:3450.50,
    SOL:145.25
  })

  useEffect(()=>{
    const timer = setInterval(()=>{
      setcryptoPrices((prevprices)=>{
        const btcChange = (Math.random()-0.5)*100
        const ethChange = (Math.random()-0.5)*10
        const solChange = (Math.random()-0.5)*1

        return{
          BTC:Math.max(1000,prevprices.BTC + btcChange),
          ETH:Math.max(100,prevprices.ETH + ethChange),
          SOL:Math.max(10,prevprices.SOL + solChange)
        }
      })
    },1000)
    return ()=> clearInterval(timer)
  },[])

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  
  const totalCost = tasks.reduce((sum, task) => {
    const costValue = typeof task.cost === 'number' ? task.cost : parseFloat(task.cost) || 0;
    return sum + costValue;
  }, 0);

  return (
    <div className="min-h-screen w-full bg-slate-100 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-50">
      
      {/* Top Header Section */}
      <header className="border-b border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">Crypto & Task Matrix</h1>
          <button
            onClick={toggleTheme}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium bg-slate-50 hover:bg-slate-100 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 cursor-pointer"
          >
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          
          <div className="flex flex-col gap-6 md:col-span-1">
            
            {/* create task */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-sm font-semibold mb-4 text-slate-500 dark:text-slate-400 uppercase tracking-wider">
             {EditTaskId ? "⚡ Edit Selected Task" : "Create New Task"}
              </h2>
              
                 
              <form onSubmit={handleAddTask} className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                    Task Description
                  </label>
                  <input
                    type="text"value={taskText}
                    onChange={(e) => setTaskText(e.target.value)}
                    placeholder="Enter what to do..."
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition-all focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                  /></div>

                  <div>
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                    Estimated Cost / Value
                  </label>
                  <input
                    type="number"
                    value={taskCost}
                    onChange={(e) => setTaskCost(e.target.value)}
                    placeholder="0.00"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition-all focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                

                <button type="submit"
                   className={`w-full rounded-lg py-2 text-sm font-medium text-white transition-colors shadow-sm cursor-pointer ${
                    EditTaskId ? "bg-amber-500 hover:bg-amber-600" : "bg-blue-600 hover:bg-blue-700"
                    }`}>
                    {EditTaskId ? "Update Matrix Task" : "Add to Matrix"}
                  </button>
              </form>
            </div>
          
           {/* Analytics Matrix */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-sm font-semibold mb-4 text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Analytics Matrix
              </h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg dark:bg-slate-800/50 dark:border-slate-800">
                  <p className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase">Total Tasks</p>
                  <p className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100 mt-1">
                    {totalTasks}
                  </p>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg dark:bg-slate-800/50 dark:border-slate-800">
                  <p className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase">Completed</p>
                  <p className="text-2xl font-bold tracking-tight text-green-600 dark:text-green-400 mt-1">
                    {completedTasks} <span className="text-xs font-normal text-slate-400">/ {totalTasks}</span>
                  </p>
                </div>

                <div className="col-span-2 p-3 bg-blue-50/50 border border-blue-100/50 rounded-lg dark:bg-blue-950/20 dark:border-blue-900/30">
                  <p className="text-xs font-medium text-blue-500 dark:text-blue-400 uppercase">Total Cost Matrix</p>
                  <p className="text-3xl font-mono font-bold text-blue-600 dark:text-blue-400 mt-1">
                    ${totalCost.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>

            {/* live Crypto Tickers */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-sm font-semibold mb-4 text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Live Crypto Tickers
              </h2>
              <div className="flex flex-col gap-3">
                {/* Bitcoin Row */}
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800/40">
                  <span className="text-xs font-bold text-amber-500">🪙 BTC (Bitcoin)</span>
                  <span className="text-sm font-mono font-bold">${cryptoPrices.BTC.toFixed(2)}</span>
                </div>
                {/* Ethereum Row */}
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800/40">
                  <span className="text-xs font-bold text-indigo-500">🔷 ETH (Ethereum)</span>
                  <span className="text-sm font-mono font-bold">${cryptoPrices.ETH.toFixed(2)}</span>
                </div>
                {/* Solana Row */}
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800/40">
                  <span className="text-xs font-bold text-purple-500">🔮 SOL (Solana)</span>
                  <span className="text-sm font-mono font-bold">${cryptoPrices.SOL.toFixed(2)}</span>
                </div>
              </div>
            </div>

          </div>

          <div className="md:col-span-2">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-sm font-semibold mb-4 text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Task Workspace Matrix ({tasks.length})
              </h2>

              {tasks.length === 0 ? (
                <div className="h-64 flex items-center justify-center text-sm text-slate-400 border border-dashed border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50/50 dark:bg-slate-900/50">
                  No tasks available. Ready for task input integration.
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {tasks.map((task) => {
                    const cleanCost = typeof task.cost === 'number' ? task.cost : parseFloat(task.cost) || 0;
                    return (
                      <div
                        key={task.id}
                        className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                          task.completed
                            ? "bg-slate-50/50 border-slate-200 opacity-80 dark:bg-slate-900/40 dark:border-slate-800"
                            : "bg-white border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => handleToggleTask(task.id)}
                            className="h-4 w-4 rounded border-slate-300 text-blue-600 cursor-pointer"
                          />
                          <span className={`text-sm ${task.completed ? "line-through text-slate-400" : "text-slate-800 dark:text-slate-200"}`}>
                            {task.text}
                          </span>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className="text-xs font-mono font-semibold bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
                            ${cleanCost.toFixed(2)}
                          </span>
                         
                        <button onClick={() => {
                        setEditTaskId(task.id);       
                        setTaskText(task.text);     
                        setTaskCost(task.cost.toString()); 
                        }}
                      className="text-xs font-medium text-amber-500 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300 cursor-pointer">
                      Edit</button>

                          <button
                            onClick={() => handletaskdelete(task.id)}
                            className="text-xs font-medium text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

export default TaskDashboard;
