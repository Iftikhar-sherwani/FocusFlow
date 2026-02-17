import React, { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Task } from '../types';
import CircularButton from './CircularButton';
import { RefreshCw, Zap } from 'lucide-react';
import { generateMotivationalQuote } from '../services/geminiService';

interface DashboardProps {
  tasks: Task[];
}

const Dashboard: React.FC<DashboardProps> = ({ tasks }) => {
  const [quote, setQuote] = useState<string>("Ready to conquer the day?");
  const [loadingQuote, setLoadingQuote] = useState(false);

  const total = tasks.length;
  const completed = tasks.filter(t => t.isCompleted).length;
  const pending = total - completed;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Simple logic to determine if "behind" (e.g., less than 50% done after noon)
  const hour = new Date().getHours();
  const isBehind = (hour > 12 && completionRate < 30) || (hour > 16 && completionRate < 70);

  const data = [
    { name: 'Completed', value: completed },
    { name: 'Pending', value: pending },
  ];

  const COLORS = ['#10b981', '#fb923c']; // Emerald-500, Orange-400

  const handleGetMotivation = async () => {
    setLoadingQuote(true);
    const newQuote = await generateMotivationalQuote(completed, total, isBehind);
    setQuote(newQuote);
    setLoadingQuote(false);
  };

  useEffect(() => {
    // Initial fetch if we have tasks
    if (tasks.length > 0) {
        handleGetMotivation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only on mount

  return (
    <div className="w-full max-w-2xl mx-auto pb-24 space-y-6">
        {/* Header Section */}
        <div className="bg-white p-6 rounded-[2rem] shadow-sm">
            <h2 className="text-2xl font-bold text-secondary-dark mb-1">Performance Overview</h2>
            <p className="text-secondary">
                You are {isBehind ? <span className="text-accent-danger font-bold">behind schedule</span> : <span className="text-accent-success font-bold">on track</span>}.
            </p>
        </div>

        {/* Chart Section */}
        <div className="bg-white p-6 rounded-[2rem] shadow-sm flex flex-col items-center">
            <div className="h-64 w-full">
                {total === 0 ? (
                    <div className="h-full w-full flex items-center justify-center text-stone-400">
                        No data yet
                    </div>
                ) : (
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                fill="#8884d8"
                                paddingAngle={5}
                                dataKey="value"
                                stroke="none"
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip 
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                )}
            </div>
            <div className="flex gap-8 mt-4">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                    <span className="text-sm font-medium text-secondary-dark">{completed} Done</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-orange-400"></div>
                    <span className="text-sm font-medium text-secondary-dark">{pending} Pending</span>
                </div>
            </div>
        </div>

        {/* Motivation Card */}
        <div className="relative overflow-hidden bg-gradient-to-br from-orange-400 to-red-500 p-6 rounded-[2rem] shadow-lg text-white">
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <Zap size={120} />
            </div>
            
            <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-bold opacity-90 uppercase tracking-wider">Motivation</h3>
                    <button 
                        onClick={handleGetMotivation}
                        disabled={loadingQuote}
                        className="p-2 rounded-full hover:bg-white/20 transition-colors disabled:animate-spin"
                    >
                        <RefreshCw size={20} />
                    </button>
                </div>
                <p className="text-2xl font-medium leading-relaxed font-serif italic">
                    "{quote}"
                </p>
            </div>
        </div>
    </div>
  );
};

export default Dashboard;
