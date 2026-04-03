import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProgressRing } from '../components/ProgressRing';
import { TrendingUp, Bell, Calendar, ArrowRight, Activity, DollarSign, Target, Plus, Trash2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useAppContext } from '../context/AppContext';

const spendingData = [
  { name: 'Mon', value: 400 },
  { name: 'Tue', value: 300 },
  { name: 'Wed', value: 600 },
  { name: 'Thu', value: 800 },
  { name: 'Fri', value: 500 },
  { name: 'Sat', value: 900 },
  { name: 'Sun', value: 700 },
];

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { tasks, setTasks, goals, investments } = useAppContext();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [newTask, setNewTask] = useState('');

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    const newT = {
      id: Date.now(),
      title: newTask,
      category: 'Geral',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      done: false
    };
    setTasks([...tasks, newT]);
    setNewTask('');
  };

  const handleDeleteTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const handleToggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const doneCount = tasks.filter(t => t.done).length;
  const progressPercent = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;
  
  const notifications = [
    { id: 1, title: 'Client Presentation', status: 'Em atraso', time: 'Atrasado há 2 horas', type: 'urgent' },
    { id: 2, title: 'Revisão de Estratégia Q2', status: 'Expira amanhã', time: 'Faltam 14h', type: 'warning' }
  ];

  const today = new Date();
  const currentMonth = today.toLocaleString('default', { month: 'long' });
  const currentYear = today.getFullYear();
  const currentDay = today.getDate();
  
  const daysInMonth = new Date(currentYear, today.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, today.getMonth(), 1).getDay();
  
  const days = [];
  for (let i = 0; i < firstDayOfMonth; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  return (
    <div className="max-w-7xl mx-auto space-y-10">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-display font-bold tracking-tight mb-2">Good morning, Alex</h1>
          <p className="text-text-secondary text-lg">Your momentum is strong today. {progressPercent}% of your daily focus is complete.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <button 
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className={`p-3 relative border border-border-subtle rounded-2xl transition-all duration-300 ${isNotificationsOpen ? 'bg-black/5 text-text-primary' : 'bg-bg-secondary text-text-secondary hover:text-text-primary'}`}
            >
              <Bell className="w-6 h-6" />
              {notifications.length > 0 && (
                <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-accent-rose rounded-full border-2 border-bg-secondary"></span>
              )}
            </button>

            {isNotificationsOpen && (
              <div className="absolute right-0 top-full mt-4 w-80 glass-card p-0 tonal-depth z-50 overflow-hidden shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
                <div className="p-4 border-b border-black/5 flex items-center justify-between bg-black/5">
                  <h3 className="text-xs font-bold font-display uppercase tracking-widest text-text-primary">Notificações</h3>
                  <span className="text-[10px] font-bold text-bg-primary bg-text-primary px-2 py-0.5 rounded-full">{notifications.length}</span>
                </div>
                <div className="max-h-[300px] overflow-y-auto no-scrollbar">
                  {notifications.map(notif => (
                    <div key={notif.id} className="p-4 border-b border-black/5 hover:bg-black/5 transition-colors cursor-pointer flex gap-3 group">
                      <div className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${notif.type === 'urgent' ? 'bg-accent-rose shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 'bg-accent-gold shadow-[0_0_8px_rgba(212,175,55,0.5)]'}`} />
                      <div>
                        <p className="font-bold text-sm text-text-primary group-hover:text-accent-gold transition-colors">{notif.title}</p>
                        <p className={`text-xs mt-1 font-bold ${notif.type === 'urgent' ? 'text-accent-rose' : 'text-accent-gold'}`}>{notif.status}</p>
                        <p className="text-[10px] text-text-secondary mt-1 uppercase tracking-wider">{notif.time}</p>
                      </div>
                    </div>
                  ))}
                  {notifications.length === 0 && (
                    <div className="p-8 text-center text-text-secondary font-bold text-sm">
                      Você está em dia!
                    </div>
                  )}
                </div>
                <div 
                  onClick={() => navigate('/tasks')}
                  className="p-3 text-center bg-black/5 hover:bg-black/10 transition-colors cursor-pointer"
                >
                  <button className="text-xs font-bold text-text-primary transition-colors">Ver todas as tarefas</button>
                </div>
              </div>
            )}
          </div>
          <div className="relative">
            <button 
              onClick={() => setIsCalendarOpen(!isCalendarOpen)}
              className={`p-3 border border-border-subtle rounded-2xl transition-all duration-300 ${isCalendarOpen ? 'bg-black/5 text-text-primary' : 'bg-bg-secondary text-text-secondary hover:text-text-primary'}`}
            >
              <Calendar className="w-6 h-6" />
            </button>

            {isCalendarOpen && (
              <div className="absolute right-0 top-full mt-4 w-80 glass-card p-6 tonal-depth z-50">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold font-display">{currentMonth} {currentYear}</h3>
                </div>
                <div className="grid grid-cols-7 gap-2 mb-2">
                  {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                    <div key={day} className="text-center text-xs font-bold text-text-secondary uppercase tracking-widest">{day}</div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {days.map((day, i) => (
                    <div 
                      key={i} 
                      className={`h-8 flex items-center justify-center rounded-lg text-sm font-medium ${
                        day === currentDay 
                          ? 'bg-accent-gold text-bg-primary font-bold shadow-lg' 
                          : day 
                            ? 'text-text-primary hover:bg-black/5 cursor-pointer transition-colors' 
                            : ''
                      }`}
                    >
                      {day || ''}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Success Ring & Focus */}
        <div className="lg:col-span-4 glass-card p-8 flex flex-col items-center justify-center text-center tonal-depth">
          <ProgressRing progress={progressPercent} size={220} strokeWidth={12} color="#D4AF37">
            <div className="flex flex-col items-center">
              <span className="text-5xl font-display font-bold">{progressPercent}%</span>
              <span className="text-xs text-text-secondary uppercase tracking-widest mt-1">Success Rate</span>
            </div>
          </ProgressRing>
          <div className="mt-10 w-full flex flex-col items-start space-y-4">
            <div className="flex items-center justify-between w-full">
              <h3 className="text-lg font-display font-semibold">Foco de Hoje</h3>
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold tracking-widest text-text-secondary block">Taxa Mensal</span>
                <span className="text-sm font-bold text-accent-teal">85% Concluído</span>
              </div>
            </div>
            
            <form onSubmit={handleAddTask} className="w-full flex items-center gap-2 mb-2">
              <input 
                type="text" 
                value={newTask}
                onChange={e => setNewTask(e.target.value)}
                placeholder="Nova tarefa diária..."
                className="flex-1 bg-black/5 border border-black/5 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-accent-gold transition-colors text-text-primary placeholder:text-text-secondary/50"
              />
              <button type="submit" className="p-2.5 bg-accent-gold text-bg-primary rounded-xl hover:scale-105 transition-all">
                <Plus className="w-5 h-5" />
              </button>
            </form>

            <div className="space-y-3 w-full max-h-[300px] overflow-y-auto no-scrollbar pb-2">
              {tasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-3 bg-black/5 rounded-2xl border border-black/5 group hover:bg-black/10 transition-colors">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <button 
                      onClick={() => handleToggleTask(task.id)}
                      className={`w-5 h-5 shrink-0 rounded-full border-2 flex items-center justify-center transition-all ${task.done ? 'bg-accent-gold border-accent-gold' : 'border-black/20 hover:border-accent-gold'}`}
                    >
                      {task.done && <Activity className="w-3 h-3 text-bg-primary" />}
                    </button>
                    <span className={`text-left font-medium text-sm truncate ${task.done ? 'text-text-secondary line-through' : 'text-text-primary'}`}>{task.title}</span>
                  </div>
                  <button 
                    onClick={() => handleDeleteTask(task.id)}
                    className="opacity-0 group-hover:opacity-100 p-1.5 text-text-secondary hover:text-accent-rose hover:bg-accent-rose/10 rounded-lg transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {tasks.length === 0 && <p className="text-sm text-text-secondary text-center py-4">Nenhuma tarefa para o foco de hoje.</p>}
            </div>
          </div>
        </div>

        {/* Goals & Finance */}
        <div className="lg:col-span-8 space-y-8">
          {/* Active Goals */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {goals.slice(0, 2).map((goal, i) => {
              const progress = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100) || 0);
              return (
                <div key={i} className="glass-card p-6 border-l-4 tonal-depth flex flex-col justify-between" style={{ borderLeftColor: goal.color }}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 rounded-xl" style={{ backgroundColor: `${goal.color}20` }}>
                      {goal.icon === 'DollarSign' ? <DollarSign className="w-6 h-6" style={{ color: goal.color }} /> : <Activity className="w-6 h-6" style={{ color: goal.color }} />}
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest" style={{ color: goal.color }}>{goal.type}</span>
                  </div>
                  <h3 className="text-xl font-display font-bold mb-2 line-clamp-1">{goal.title}</h3>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-sm text-text-secondary mb-1">Saved</p>
                      <p className="text-2xl font-display font-bold">${goal.currentAmount.toLocaleString()}</p>
                    </div>
                    <div className="w-24 h-2 bg-black/5 rounded-full overflow-hidden">
                      <div className="h-full" style={{ width: `${progress}%`, backgroundColor: goal.color }} />
                    </div>
                  </div>
                </div>
              );
            })}
            {goals.length === 0 && (
              <div className="glass-card col-span-1 md:col-span-2 p-6 flex justify-center text-text-secondary">
                No active goals.
              </div>
            )}
          </div>

          {/* Spending Trend */}
          <div className="glass-card p-8 tonal-depth">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-display font-bold">Net Worth & Trend</h3>
                <p className="text-sm text-text-secondary">Current Portfolio Value</p>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-2xl font-display font-bold text-text-primary">
                  {investments.reduce((acc, curr) => acc + curr.amount, 0).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                </span>
                <div className="flex items-center gap-1.5 text-accent-teal text-sm mt-1">
                  <TrendingUp className="w-4 h-4" />
                  <span className="font-bold">Active</span>
                </div>
              </div>
            </div>
            <div className="h-[240px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={spendingData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#A1A1AA', fontSize: 12 }}
                    dy={10}
                  />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#141414', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    itemStyle={{ color: '#FFFFFF' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#D4AF37" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card p-8 tonal-depth">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-display font-bold">Recent Reminders</h3>
            <button className="text-sm font-bold text-accent-gold flex items-center gap-2 hover:gap-3 transition-all duration-300">
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-4">
            {[
              { title: 'Philosophy Masterclass', time: 'Tomorrow, 10:00 AM', type: 'Personal' },
              { title: 'Quarterly Tax Filing', time: 'Friday, 02:00 PM', type: 'Finance' },
            ].map((reminder, i) => (
              <div key={i} className="flex items-center justify-between p-5 bg-black/5 rounded-2xl border border-black/5 hover:bg-black/10 transition-all duration-300 cursor-pointer">
                <div className="flex items-center gap-5">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${reminder.type === 'Personal' ? 'bg-accent-teal/20 text-accent-teal' : 'bg-accent-gold/20 text-accent-gold'}`}>
                    <Bell className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{reminder.title}</h4>
                    <p className="text-sm text-text-secondary">{reminder.time}</p>
                  </div>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-text-secondary">{reminder.type}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-8 bg-accent-gold tonal-depth flex flex-col justify-between">
          <div>
            <div className="w-14 h-14 bg-bg-primary rounded-2xl flex items-center justify-center mb-6">
              <Target className="w-8 h-8 text-accent-gold" />
            </div>
            <h3 className="text-2xl font-display font-bold text-bg-primary mb-2">Weekly Review</h3>
            <p className="text-bg-primary/70 font-medium">You've hit 92% of your targets this week. Ready for the next level?</p>
          </div>
          <button className="w-full py-4 bg-bg-primary text-accent-gold rounded-2xl font-bold text-lg hover:scale-[1.02] transition-all duration-300 mt-8">
            Start Review
          </button>
        </div>
      </div>
    </div>
  );
};
