import React, { useState } from 'react';
import { Task } from '../types';
import CircularButton from './CircularButton';
import { Plus, Check, Trash2, Calendar } from 'lucide-react';

interface TaskListProps {
  tasks: Task[];
  onAddTask: (title: string, scheduledDate: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onAddTask, onToggleTask, onDeleteTask }) => {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  
  // Default to today
  const today = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(today);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    onAddTask(newTaskTitle, selectedDate);
    setNewTaskTitle('');
    setIsAdding(false);
  };

  // Sort: Incomplete first, then by creation time
  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.isCompleted === b.isCompleted) return 0;
    return a.isCompleted ? 1 : -1;
  });

  return (
    <div className="w-full max-w-2xl mx-auto pb-24">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-secondary-dark">My Objectives</h2>
        <div className="text-sm text-secondary font-medium bg-white px-3 py-1 rounded-full shadow-sm">
            {today === selectedDate ? "Today" : selectedDate}
        </div>
      </div>

      <div className="space-y-3">
        {sortedTasks.length === 0 && !isAdding && (
          <div className="text-center py-10 text-secondary opacity-60">
            <p>No tasks yet. Start by adding one!</p>
          </div>
        )}

        {sortedTasks.map((task) => (
          <div 
            key={task.id} 
            className={`group flex items-center p-4 rounded-3xl transition-all duration-300 ${
              task.isCompleted ? 'bg-stone-200 opacity-60' : 'bg-white shadow-sm hover:shadow-md'
            }`}
          >
            <button
              onClick={() => onToggleTask(task.id)}
              className={`h-8 w-8 rounded-full border-2 flex items-center justify-center transition-colors mr-4 ${
                task.isCompleted 
                  ? 'bg-accent-success border-accent-success text-white' 
                  : 'border-stone-300 hover:border-primary'
              }`}
            >
              {task.isCompleted && <Check size={16} strokeWidth={3} />}
            </button>
            
            <div className="flex-1">
              <p className={`font-medium ${task.isCompleted ? 'line-through text-stone-500' : 'text-stone-800'}`}>
                {task.title}
              </p>
            </div>

            <button 
              onClick={() => onDeleteTask(task.id)}
              className="h-8 w-8 rounded-full flex items-center justify-center text-stone-400 hover:text-accent-danger hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      {/* Floating Add Button Area */}
      {isAdding ? (
        <form onSubmit={handleSubmit} className="fixed bottom-24 left-4 right-4 max-w-2xl mx-auto bg-white p-4 rounded-[2rem] shadow-xl border border-orange-100 animate-in slide-in-from-bottom-5">
           <div className="flex flex-col gap-3">
             <input
                autoFocus
                type="text"
                placeholder="What needs to be done?"
                className="w-full text-lg font-medium text-stone-800 placeholder:text-stone-400 outline-none bg-transparent px-2"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
             />
             <div className="flex items-center justify-between border-t border-stone-100 pt-3">
                <div className="flex items-center text-stone-500 text-sm">
                    <Calendar size={16} className="mr-2" />
                    <input 
                        type="date" 
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="bg-transparent outline-none"
                    />
                </div>
                <div className="flex gap-2">
                    <CircularButton 
                        type="button" 
                        variant="ghost" 
                        size="sm" 
                        label="Cancel" 
                        onClick={() => setIsAdding(false)} 
                    />
                    <CircularButton 
                        type="submit" 
                        variant="primary" 
                        size="sm" 
                        label="Add Task" 
                    />
                </div>
             </div>
           </div>
        </form>
      ) : (
        <div className="fixed bottom-24 right-6">
            <CircularButton 
                onClick={() => setIsAdding(true)} 
                variant="primary" 
                size="lg" 
                icon={<Plus size={32} />} 
                className="shadow-xl shadow-orange-500/30"
            />
        </div>
      )}
    </div>
  );
};

export default TaskList;
