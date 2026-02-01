import React from 'react';
import { Trash2, Edit2, Calendar, ChevronRight, Clock, Zap, CheckCircle } from 'lucide-react';

const TaskList = ({ tasks, onDelete, onEdit }) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'Pending': 
        return { 
          style: 'bg-orange-50 text-orange-700 border-orange-100 shadow-orange-50', 
          icon: <Clock size={16} className="mr-2 shrink-0" />,
          dot: 'bg-orange-500',
          gradient: 'from-orange-500/10 to-transparent'
        };
      case 'In Progress': 
        return { 
          style: 'bg-blue-50 text-blue-700 border-blue-100 shadow-blue-50', 
          icon: <Zap size={16} className="mr-2 shrink-0" />,
          dot: 'bg-blue-500',
          gradient: 'from-blue-500/10 to-transparent'
        };
      case 'Completed': 
        return { 
          style: 'bg-emerald-50 text-emerald-700 border-emerald-100 shadow-emerald-50', 
          icon: <CheckCircle size={16} className="mr-2 shrink-0" />,
          dot: 'bg-emerald-500',
          gradient: 'from-emerald-500/10 to-transparent'
        };
      default: 
        return { 
          style: 'bg-gray-50 text-gray-700 border-gray-100 shadow-gray-50', 
          icon: null,
          dot: 'bg-gray-500',
          gradient: 'from-gray-500/10 to-transparent'
        };
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center py-24 bg-white/50 backdrop-blur-sm rounded-[3rem] border-4 border-dashed border-gray-100 shadow-inner group transition-all duration-500 hover:border-indigo-200">
        <div className="bg-indigo-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-indigo-100">
          <Calendar className="text-indigo-300 w-12 h-12" />
        </div>
        <h3 className="text-2xl font-black text-gray-800 mb-2">Zero Tasks Found</h3>
        <p className="text-gray-400 font-bold max-w-[240px] mx-auto uppercase text-[10px] tracking-widest leading-relaxed">
          Your dashboard is clear. Ready to start a new mission?
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-8">
      {tasks.map((task, index) => {
        const config = getStatusConfig(task.status);
        return (
          <div
            key={task._id}
            className="group relative card-base p-8 hover:card-hover flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 overflow-hidden animate-slide-up"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            {/* Status gradient background splash */}
            <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl ${config.gradient} rounded-full -mr-32 -mt-32 transition-transform duration-1000 group-hover:scale-150`}></div>
            
            {/* Left accent bar */}
            <div className={`absolute left-0 top-0 bottom-0 w-2 ${config.dot} opacity-40 group-hover:opacity-100 transition-opacity`}></div>

            <div className="flex-1 min-w-0 relative z-10">
              <div className="flex items-center gap-3 mb-3">
                <span className={`status-badge ${task.status === 'Pending' ? 'status-pending' : task.status === 'In Progress' ? 'status-in-progress' : 'status-completed'}`}>
                  {config.icon}
                  {task.status}
                </span>
                <span className="text-[10px] font-black text-gray-400 flex items-center tracking-widest uppercase ml-2">
                  <Clock size={12} className="mr-2 text-indigo-300 shrink-0" />
                  {new Date(task.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                </span>
              </div>
              <h3 className="text-2xl font-black text-gray-900 truncate mb-2 group-hover:text-indigo-600 transition-colors tracking-tight">
                {task.title}
              </h3>
              <p className="text-gray-500 text-sm font-bold line-clamp-2 leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                {task.description || 'No strategy defined for this objective.'}
              </p>
            </div>

            <div className="flex items-center gap-3 sm:self-center relative z-10">
              <button 
                className="p-4 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-[1.2rem] transition-all duration-300 active:scale-90 shadow-sm hover:shadow-md border border-transparent hover:border-indigo-100" 
                onClick={() => onEdit(task)}
                title="Edit Objective"
              >
                <Edit2 size={20} strokeWidth={3} />
              </button>
              <button 
                className="p-4 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-[1.2rem] transition-all duration-300 active:scale-90 shadow-sm hover:shadow-md border border-transparent hover:border-rose-100" 
                onClick={() => onDelete(task._id)}
                title="Remove Objective"
              >
                <Trash2 size={20} strokeWidth={3} />
              </button>
              <div className="ml-2 p-2 bg-gray-50 rounded-2xl text-gray-300 group-hover:text-indigo-500 group-hover:translate-x-2 transition-all duration-500 group-hover:bg-indigo-50">
                <ChevronRight size={20} strokeWidth={4} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TaskList;
