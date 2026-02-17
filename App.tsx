import React, { useState, useEffect } from 'react';
import { View, Task } from './types';
import Dashboard from './components/Dashboard';
import TaskList from './components/TaskList';
import Review from './components/Review';
import CircularButton from './components/CircularButton';
import { LayoutDashboard, CheckSquare, BarChart2 } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.TASKS);
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('focusflow_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('focusflow_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (title: string, scheduledDate: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      isCompleted: false,
      createdAt: Date.now(),
      scheduledDate,
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => 
      t.id === id 
        ? { ...t, isCompleted: !t.isCompleted, completedAt: !t.isCompleted ? Date.now() : undefined } 
        : t
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const renderView = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <Dashboard tasks={tasks} />;
      case View.TASKS:
        return (
          <TaskList 
            tasks={tasks} 
            onAddTask={addTask} 
            onToggleTask={toggleTask} 
            onDeleteTask={deleteTask}
          />
        );
      case View.REVIEW:
        return <Review tasks={tasks} onFinishReview={() => setCurrentView(View.TASKS)} />;
      default:
        return <TaskList tasks={tasks} onAddTask={addTask} onToggleTask={toggleTask} onDeleteTask={deleteTask} />;
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-orange-200">
      {/* Top Header */}
      <header className="fixed top-0 left-0 right-0 bg-stone-50/90 backdrop-blur-md z-30 px-6 py-4 border-b border-stone-200/50">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-lg">
                F
            </div>
            <h1 className="text-xl font-bold tracking-tight text-stone-800">FocusFlow</h1>
          </div>
          <div className="text-xs font-medium text-stone-400 bg-stone-100 px-2 py-1 rounded-full">
            BETA
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 px-4 min-h-screen">
        {renderView()}
      </main>

      {/* Bottom Navigation Dock */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-xl border border-white/20 shadow-2xl shadow-stone-300/50 rounded-full px-2 py-2 flex items-center gap-2 z-50">
        <CircularButton 
          variant={currentView === View.TASKS ? 'primary' : 'ghost'}
          onClick={() => setCurrentView(View.TASKS)}
          size="md"
          icon={<CheckSquare size={20} />}
          aria-label="Tasks"
        />
        <CircularButton 
          variant={currentView === View.DASHBOARD ? 'primary' : 'ghost'}
          onClick={() => setCurrentView(View.DASHBOARD)}
          size="md"
          icon={<LayoutDashboard size={20} />}
          aria-label="Dashboard"
        />
        <CircularButton 
          variant={currentView === View.REVIEW ? 'primary' : 'ghost'}
          onClick={() => setCurrentView(View.REVIEW)}
          size="md"
          icon={<BarChart2 size={20} />}
          aria-label="Review"
        />
      </nav>
    </div>
  );
};

export default App;
