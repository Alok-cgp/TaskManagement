import React, { useState, useEffect } from 'react';
import { PlusCircle, FileText, CheckCircle, Clock, Zap, Target, Send } from 'lucide-react';

const TaskForm = ({ onSubmit, initialTask }) => {
  const [task, setTask] = useState({ title: '', description: '', status: 'Pending' });

  useEffect(() => {
    if (initialTask) {
      setTask(initialTask);
    } else {
      setTask({ title: '', description: '', status: 'Pending' });
    }
  }, [initialTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.title.trim()) return;
    onSubmit(task);
    if (!initialTask) {
      setTask({ title: '', description: '', status: 'Pending' });
    }
  };

  return (
    <div className="relative">
      {/* Decorative background glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-rose-400 via-purple-500 to-indigo-500 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>

      <form
        className="card-base p-10 flex flex-col gap-8 relative overflow-hidden group transition-all duration-500"
        onSubmit={handleSubmit}
      >
        {/* Animated corner gradient */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>

        <div className="flex items-center gap-6 mb-4">
          <div className="p-4 bg-indigo-600 rounded-3xl shadow-xl shadow-indigo-200 shrink-0">
            <PlusCircle className="text-white" size={28} />
          </div>
          <div className="min-w-0">
            <h2 className="text-3xl font-black text-gray-800 tracking-tight truncate">
              {initialTask ? 'Refine Objective' : 'New Objective'}
            </h2>
            <p className="text-gray-400 text-[11px] font-bold uppercase tracking-[0.2em] mt-1">
              Set your target for today
            </p>
          </div>
        </div>

        <div className="grid gap-8">
          {/* Objective Input */}
          <div className="flex items-center bg-gray-50/80 border-2 border-transparent focus-within:border-indigo-500 focus-within:bg-white rounded-[1.8rem] transition-all duration-300 shadow-inner px-8 group/input">
            <div className="shrink-0 text-indigo-400 group-focus-within/input:text-indigo-600 transition-colors mr-6">
              <Target size={24} strokeWidth={2.5} />
            </div>
            <input
              type="text"
              placeholder="Objective Title"
              className="w-full py-7 text-xl bg-transparent outline-none font-black text-gray-700 placeholder:text-gray-300"
              value={task.title}
              onChange={(e) => setTask({ ...task, title: e.target.value })}
              required
            />
          </div>

          {/* Strategy Input */}
          <div className="flex items-start bg-gray-50/80 border-2 border-transparent focus-within:border-indigo-500 focus-within:bg-white rounded-[1.8rem] transition-all duration-300 shadow-inner px-8 py-2 group/input">
            <div className="shrink-0 text-indigo-400 group-focus-within/input:text-indigo-600 transition-colors mr-6 mt-6">
              <FileText size={24} strokeWidth={2.5} />
            </div>
            <textarea
              placeholder="Strategy & Details..."
              className="w-full py-6 min-h-[160px] bg-transparent outline-none font-bold text-gray-700 placeholder:text-gray-300 leading-relaxed resize-none"
              value={task.description}
              onChange={(e) => setTask({ ...task, description: e.target.value })}
            ></textarea>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { id: 'Pending', icon: Clock, color: 'peer-checked:bg-orange-500 peer-checked:text-white bg-orange-50 text-orange-600', label: 'Pending' },
              { id: 'In Progress', icon: Zap, color: 'peer-checked:bg-blue-500 peer-checked:text-white bg-blue-50 text-blue-600', label: 'Doing' },
              { id: 'Completed', icon: CheckCircle, color: 'peer-checked:bg-emerald-500 peer-checked:text-white bg-emerald-50 text-emerald-600', label: 'Done' }
            ].map((status) => (
              <label key={status.id} className="cursor-pointer group/label relative">
                <input
                  type="radio"
                  name="status"
                  className="hidden peer"
                  value={status.id}
                  checked={task.status === status.id}
                  onChange={(e) => setTask({ ...task, status: e.target.value })}
                />
                <div className={`flex items-center justify-center gap-3 p-5 rounded-3xl border-2 border-transparent transition-all duration-300 ${status.color} font-black text-xs uppercase tracking-widest group-hover/label:scale-[1.02] shadow-sm`}>
                  <status.icon size={20} className="shrink-0" />
                  <span>{status.label}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="flex gap-4 pt-2">
          <button
            type="submit"
            className="btn-primary flex-[2] flex items-center justify-center gap-3 group/btn"
          >
            <span className="tracking-widest uppercase text-xs">
              {initialTask ? 'Update Mission' : 'Deploy Task'}
            </span>
            <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
          
          {initialTask && (
            <button 
              type="button" 
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-500 font-black py-5 rounded-2xl transition-all uppercase text-xs tracking-widest active:scale-95"
              onClick={() => onSubmit(null)}
            >
              Abort
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
