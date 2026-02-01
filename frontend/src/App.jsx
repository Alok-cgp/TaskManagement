import { useState, useEffect } from 'react';
import axios from 'axios';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { Layout, CheckCircle2, ListTodo, AlertCircle, Sparkles } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setTasks(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch tasks. Make sure the backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOrUpdate = async (taskData) => {
    if (taskData === null) {
      setEditingTask(null);
      return;
    }

    try {
      if (editingTask) {
        await axios.put(`${API_URL}/${editingTask._id}`, taskData);
        setEditingTask(null);
      } else {
        await axios.post(API_URL, taskData);
      }
      fetchTasks();
    } catch (err) {
      setError('Failed to save task.');
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchTasks();
      } catch (err) {
        setError('Failed to delete task.');
        console.error(err);
      }
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'Completed').length,
    pending: tasks.filter(t => t.status === 'Pending').length,
    inProgress: tasks.filter(t => t.status === 'In Progress').length
  };

  return (
    <div className="min-h-screen selection:bg-rose-100 selection:text-rose-700">
      {/* Dynamic Animated Background */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-200/50 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-200/50 rounded-full blur-[120px] animate-pulse delay-700"></div>
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-rose-100/40 rounded-full blur-[100px]"></div>
      </div>

      {/* Main Header with Gradient */}
      <div className="gradient-header pt-16 pb-32 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <header className="animate-fade-in">
            <div className="inline-flex items-center justify-center p-4 bg-white/20 rounded-3xl backdrop-blur-xl mb-6 border border-white/30 shadow-xl ring-1 ring-white/50">
              <Sparkles className="text-white w-10 h-10 animate-bounce" />
            </div>
            <h1 className="text-5xl font-black text-white tracking-tight mb-3 drop-shadow-2xl">
              Task <span className="text-rose-200">Master</span>
            </h1>
            <p className="text-indigo-50 text-xl font-medium opacity-90 max-w-lg mx-auto leading-relaxed">
              Experience the future of productivity with our vibrant task management suite.
            </p>
          </header>
        </div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 -mt-20 pb-20">
        {/* Colorful Stats Section */}
        <div className="grid grid-cols-2 gap-6 mb-12 animate-scale-in">
          {[
            { label: 'All Tasks', value: stats.total, icon: ListTodo, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            { label: 'Pending', value: stats.pending, icon: AlertCircle, color: 'text-orange-600', bg: 'bg-orange-50' },
            { label: 'Doing', value: stats.inProgress, icon: Layout, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Finished', value: stats.completed, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          ].map((stat, i) => (
            <div key={i} className="card-base p-8 flex flex-col items-center justify-center hover:card-hover group cursor-default min-w-0">
              <div className={`${stat.bg} ${stat.color} p-4 rounded-3xl mb-4 group-hover:rotate-12 transition-transform duration-300 shadow-sm shrink-0`}>
                <stat.icon size={28} />
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-gray-800 tracking-tighter leading-none mb-1">{stat.value}</div>
                <div className="text-[11px] font-black text-gray-400 uppercase tracking-[0.25em]">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {error && (
          <div className="bg-rose-50 border-2 border-rose-200 p-5 rounded-[2rem] shadow-lg mb-10 animate-in slide-in-from-left-6 flex items-center">
            <div className="bg-rose-500 p-2 rounded-full mr-4 shadow-md shadow-rose-200">
              <AlertCircle className="text-white" size={20} />
            </div>
            <p className="text-rose-700 font-bold">{error}</p>
          </div>
        )}

        <div className="grid gap-14">
          <section className="animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
            <TaskForm 
              onSubmit={handleCreateOrUpdate} 
              initialTask={editingTask} 
            />
          </section>

          <section className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-700">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 gap-4">
              <div className="flex items-center gap-5">
                <div className="w-2.5 h-12 bg-indigo-600 rounded-full shadow-lg shadow-indigo-100"></div>
                <h2 className="text-4xl font-black text-gray-800 tracking-tight">Active Stream</h2>
              </div>
              <div className="flex items-center gap-4 bg-white/50 backdrop-blur-sm px-5 py-2.5 rounded-2xl border border-white/50 shadow-sm">
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-[11px] font-black px-4 py-1.5 rounded-xl shadow-md shadow-indigo-100 tracking-[0.15em] uppercase">
                  {tasks.length} MISSION{tasks.length !== 1 ? 'S' : ''}
                </span>
              </div>
            </div>
            
            {loading ? (
              <div className="flex flex-col items-center justify-center py-24 space-y-6">
                <div className="relative">
                  <div className="w-16 h-16 border-8 border-indigo-100 rounded-full"></div>
                  <div className="w-16 h-16 border-8 border-indigo-600 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
                </div>
                <p className="text-indigo-400 font-black tracking-widest uppercase text-xs animate-pulse">Establishing Connection...</p>
              </div>
            ) : (
              <TaskList 
                tasks={tasks} 
                onDelete={handleDelete} 
                onEdit={handleEdit} 
              />
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;
