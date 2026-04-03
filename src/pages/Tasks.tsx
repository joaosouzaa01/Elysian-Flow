import React, { useState } from 'react';
import { ProgressRing } from '../components/ProgressRing';
import { CheckCircle2, Circle, Plus, Filter, MoreVertical, Flame, Calendar, Clock, Activity, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const Tasks: React.FC = () => {
  const { tasks, setTasks } = useAppContext();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<any>(null);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Work',
    time: ''
  });

  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Work', 'Health', 'Personal', 'Finance'];

  const toggleTaskDone = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const openAddModal = () => {
    setEditingTask(null);
    setFormData({ title: '', category: 'Work', time: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (task: any) => {
    setEditingTask(task);
    setFormData({ title: task.title, category: task.category, time: task.time });
    setIsModalOpen(true);
  };

  const handleSaveTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingTask) {
      setTasks(tasks.map(t => t.id === editingTask.id ? { ...t, ...formData } : t));
    } else {
      setTasks([...tasks, { id: Date.now(), ...formData, done: false }]);
    }
    setIsModalOpen(false);
  };

  const doneCount = tasks.filter(t => t.done).length;
  const progressPercent = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto space-y-10 relative">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-display font-bold tracking-tight mb-2">Daily Momentum</h1>
          <p className="text-text-secondary text-lg">Focus on the process, the results will follow.</p>
        </div>
        <button 
          onClick={openAddModal}
          className="flex items-center gap-3 px-8 py-4 bg-accent-gold text-bg-primary rounded-2xl font-bold text-lg hover:scale-[1.02] transition-all duration-300 tonal-depth"
        >
          <Plus className="w-6 h-6" />
          Add New Task
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Task List */}
        <div className="lg:col-span-8 space-y-8">
          {/* Categories */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-3 rounded-2xl font-bold text-sm whitespace-nowrap transition-all duration-300 ${
                  cat === selectedCategory ? 'bg-accent-gold text-bg-primary' : 'bg-bg-secondary border border-border-subtle text-text-secondary hover:text-text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Task List */}
          <div className="space-y-4">
            {tasks.filter(t => selectedCategory === 'All' || t.category === selectedCategory).map((task) => (
              <div
                key={task.id}
                className={`group flex items-center gap-6 p-6 glass-card border border-black/5 hover:bg-black/10 transition-all duration-300 cursor-pointer tonal-depth ${
                  task.done ? 'opacity-60' : ''
                }`}
                onClick={() => openEditModal(task)}
              >
                <button 
                  onClick={(e) => { e.stopPropagation(); toggleTaskDone(task.id); }}
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 z-10 ${
                  task.done ? 'bg-accent-gold border-accent-gold' : 'border-black/20 group-hover:border-accent-gold'
                }`}>
                  {task.done ? <CheckCircle2 className="w-5 h-5 text-bg-primary" /> : <Circle className="w-5 h-5 text-transparent" />}
                </button>
                <div className="flex-1 min-w-0">
                  <h3 className={`text-xl font-bold mb-1 ${task.done ? 'line-through text-text-secondary' : 'text-text-primary'}`}>
                    {task.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-text-secondary">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      {task.time}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-black/20" />
                    <span className="font-bold uppercase tracking-widest text-[10px] text-accent-gold">{task.category}</span>
                  </div>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); openEditModal(task); }}
                  className="p-2 text-text-secondary hover:text-text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 z-10"
                >
                  <MoreVertical className="w-6 h-6" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Stats & Mantra */}
        <div className="lg:col-span-4 space-y-8">
          {/* Momentum Progress */}
          <div className="glass-card p-8 flex flex-col items-center text-center tonal-depth">
            <h3 className="text-xl font-display font-bold mb-8">Daily Momentum</h3>
            <ProgressRing progress={progressPercent} size={180} strokeWidth={10} color="#D4AF37">
              <div className="flex flex-col items-center">
                <span className="text-4xl font-display font-bold">{doneCount}/{tasks.length}</span>
                <span className="text-[10px] text-text-secondary uppercase tracking-widest mt-1">Tasks Done</span>
              </div>
            </ProgressRing>
            <div className="mt-8 w-full grid grid-cols-2 gap-4">
              <div className="p-4 bg-black/5 rounded-2xl border border-black/5">
                <p className="text-[10px] text-text-secondary uppercase tracking-widest mb-1">Streak</p>
                <div className="flex items-center justify-center gap-2">
                  <Flame className="w-5 h-5 text-accent-gold" />
                  <span className="text-xl font-bold">12 Days</span>
                </div>
              </div>
              <div className="p-4 bg-black/5 rounded-2xl border border-black/5">
                <p className="text-[10px] text-text-secondary uppercase tracking-widest mb-1">Consistency</p>
                <div className="flex items-center justify-center gap-2">
                  <Activity className="w-5 h-5 text-accent-teal" />
                  <span className="text-xl font-bold">94%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Daily Mantra */}
          <div className="glass-card p-8 bg-accent-teal tonal-depth">
            <div className="w-12 h-12 bg-bg-primary rounded-xl flex items-center justify-center mb-6">
              <Flame className="w-6 h-6 text-accent-teal" />
            </div>
            <h3 className="text-xl font-display font-bold text-text-primary mb-4 italic">"The only way to do great work is to love what you do."</h3>
            <p className="text-text-primary/60 font-medium">— Steve Jobs</p>
          </div>

          {/* Upcoming */}
          <div className="glass-card p-8 tonal-depth">
            <h3 className="text-xl font-display font-bold mb-6">Tomorrow</h3>
            <div className="space-y-4">
              {[
                { title: 'Deep Work Session', time: '09:00 AM' },
                { title: 'Weekly Planning', time: '11:30 AM' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-black/5 rounded-2xl border border-black/5">
                  <div className="w-10 h-10 rounded-xl bg-black/5 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{item.title}</h4>
                    <p className="text-xs text-text-secondary">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal / Popup for Add/Edit Task */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div 
            className="bg-bg-primary w-full max-w-md rounded-3xl p-8 border border-black/5 tonal-depth relative shadow-2xl animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 text-text-secondary hover:text-text-primary transition-colors p-2"
            >
              <X className="w-6 h-6" />
            </button>
            
            <h2 className="text-2xl font-display font-bold mb-6 text-text-primary">
              {editingTask ? 'Edit Task' : 'Add New Task'}
            </h2>
            
            <form onSubmit={handleSaveTask} className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-text-secondary mb-2">Task Title</label>
                <input 
                  type="text" 
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  required
                  autoFocus
                  className="w-full bg-black/5 border border-black/5 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-gold transition-colors text-text-primary"
                  placeholder="E.g., Morning Workout"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-text-secondary mb-2">Category</label>
                  <select 
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value})}
                    className="w-full bg-black/5 border border-black/5 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-gold transition-colors text-text-primary appearance-none font-medium"
                  >
                    {categories.filter(c => c !== 'All').map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-text-secondary mb-2">Time</label>
                  <input 
                    type="text" 
                    value={formData.time}
                    onChange={e => setFormData({...formData, time: e.target.value})}
                    required
                    className="w-full bg-black/5 border border-black/5 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-gold transition-colors text-text-primary font-medium"
                    placeholder="09:00 AM"
                  />
                </div>
              </div>
              
              <button 
                type="submit"
                className="w-full py-4 mt-8 bg-accent-gold text-bg-primary rounded-xl font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 tonal-depth"
              >
                {editingTask ? 'Save Changes' : 'Create Task'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
