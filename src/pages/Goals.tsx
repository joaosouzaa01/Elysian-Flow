import React, { useState, useRef } from 'react';
import { Target, TrendingUp, DollarSign, Activity, Plus, MoreHorizontal, ArrowUpRight, ChevronRight, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const Goals: React.FC = () => {
  const { goals, setGoals } = useAppContext();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [visionImages, setVisionImages] = useState<string[]>([
    'https://picsum.photos/seed/travel/400/400',
    'https://picsum.photos/seed/home/400/400',
    'https://picsum.photos/seed/fitness/400/400',
    'https://picsum.photos/seed/business/400/400',
  ]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setVisionImages([...visionImages, imageUrl]);
      e.target.value = '';
    }
  };

  const handleImageRemove = (indexToRemove: number) => {
    setVisionImages(visionImages.filter((_, index) => index !== indexToRemove));
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<any>(null);
  const [formData, setFormData] = useState({
    title: '',
    type: 'Personal',
    currentAmount: 0,
    targetAmount: 0,
    deadline: '',
    color: '#D4AF37'
  });

  const getIconComponent = (name: string) => {
    switch(name) {
      case 'Activity': return Activity;
      case 'DollarSign': return DollarSign;
      case 'TrendingUp': return TrendingUp;
      default: return Target;
    }
  };

  const openAddModal = () => {
    setEditingGoal(null);
    setFormData({ title: '', type: 'Personal', currentAmount: 0, targetAmount: 0, deadline: '', color: '#D4AF37' });
    setIsModalOpen(true);
  };

  const openEditModal = (goal: any) => {
    setEditingGoal(goal);
    setFormData({
      title: goal.title,
      type: goal.type,
      currentAmount: goal.currentAmount,
      targetAmount: goal.targetAmount,
      deadline: goal.deadline,
      color: goal.color
    });
    setIsModalOpen(true);
  };

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingGoal) {
      setGoals(goals.map(g => g.id === editingGoal.id ? { ...g, ...formData, icon: editingGoal.icon } : g));
    } else {
      const defaultIcon = formData.type === 'Personal' ? 'Target' : 'DollarSign';
      setGoals([...goals, { id: Date.now(), ...formData, icon: defaultIcon }]);
    }
    setIsModalOpen(false);
  };

  const personalGoals = goals.filter(g => g.type === 'Personal');
  const financialGoals = goals.filter(g => g.type === 'Financial');

  const renderGoalCard = (goal: any) => {
    const IconComponent = getIconComponent(goal.icon);
    const progress = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100) || 0);

    return (
      <div 
        key={goal.id} 
        onClick={() => openEditModal(goal)}
        className="glass-card p-6 md:p-8 border-t-8 tonal-depth group hover:bg-black/10 transition-all duration-300 cursor-pointer flex flex-col justify-between" 
        style={{ borderTopColor: goal.color, borderRadius: '1.5rem' }}
      >
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-2xl group-hover:scale-110 transition-all duration-300" style={{ backgroundColor: `${goal.color}15` }}>
              <IconComponent className="w-8 h-8" style={{ color: goal.color }} />
            </div>
            <div>
              <h3 className="text-xl font-display font-bold">{goal.title}</h3>
              <p className="text-sm text-text-secondary font-medium">Deadline: {goal.deadline}</p>
            </div>
          </div>
          <button 
            onClick={(e) => { e.stopPropagation(); openEditModal(goal); }}
            className="p-2 text-text-secondary hover:text-text-primary"
          >
            <MoreHorizontal className="w-6 h-6" />
          </button>
        </div>

        <div className="mt-4 space-y-5">
          <div>
            <p className="text-sm font-bold tracking-widest uppercase text-text-secondary mb-1">Accumulated</p>
            <p className="text-4xl font-display font-bold tracking-tight text-text-primary">
              <span className="opacity-50 text-2xl mr-1">$</span>
              {goal.currentAmount.toLocaleString()}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-end text-sm font-bold">
              <span className="text-lg" style={{ color: goal.color }}>{progress}%</span>
              <span className="text-text-secondary">Target: ${goal.targetAmount.toLocaleString()}</span>
            </div>
            <div className="w-full h-3 bg-black/5 rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${progress}%`, backgroundColor: goal.color }} />
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto space-y-10 relative">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-display font-bold tracking-tight mb-2">Goals Manager</h1>
          <p className="text-text-secondary text-lg">Your long-term vision, broken down into actionable steps.</p>
        </div>
        <button 
          onClick={openAddModal}
          className="flex items-center gap-3 px-8 py-4 bg-accent-gold text-bg-primary rounded-2xl font-bold text-lg hover:scale-[1.02] transition-all duration-300 tonal-depth"
        >
          <Plus className="w-6 h-6" />
          Set New Goal
        </button>
      </header>

      {/* Personal Goals */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-display font-bold">Personal Goals</h2>
          <button className="text-sm font-bold text-accent-gold flex items-center gap-2 hover:gap-3 transition-all duration-300">
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {personalGoals.map(renderGoalCard)}
        </div>
      </section>

      {/* Financial Goals */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-display font-bold">Financial Goals</h2>
          <button className="text-sm font-bold text-accent-gold flex items-center gap-2 hover:gap-3 transition-all duration-300">
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {financialGoals.map(renderGoalCard)}
        </div>
      </section>

      {/* Vision Board */}
      <section className="glass-card p-10 tonal-depth bg-bg-secondary">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-display font-bold mb-2">Vision Board</h2>
            <p className="text-text-secondary">Visualize your future to manifest your goals.</p>
          </div>
          <button 
            className="p-4 bg-black/5 rounded-2xl text-text-secondary hover:text-text-primary transition-all duration-300"
            onClick={() => fileInputRef.current?.click()}
          >
            <Plus className="w-6 h-6" />
          </button>
          <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            ref={fileInputRef} 
            onChange={handleImageUpload} 
          />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {visionImages.map((img, i) => (
            <div key={i} className="relative group overflow-hidden rounded-3xl aspect-square">
              <img src={img} alt="Vision" className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              
              <button 
                onClick={(e) => { e.stopPropagation(); handleImageRemove(i); }}
                className="absolute top-3 right-3 p-2 bg-black/40 hover:bg-red-500/80 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm z-10"
                title="Remove image"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-6 pointer-events-none">
                <button className="w-full py-3 bg-text-primary text-bg-primary rounded-xl font-bold text-sm flex items-center justify-center gap-2 pointer-events-auto">
                  Explore <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modal / Popup for Add/Edit Goal */}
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
              {editingGoal ? 'Edit Goal' : 'Add New Goal'}
            </h2>
            
            <form onSubmit={handleSaveGoal} className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-text-secondary mb-2">Goal Title</label>
                <input 
                  type="text" 
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  required
                  autoFocus
                  className="w-full bg-black/5 border border-black/5 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-gold transition-colors text-text-primary"
                  placeholder="E.g., Buy a House"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-text-secondary mb-2">Category</label>
                  <select 
                    value={formData.type}
                    onChange={e => setFormData({...formData, type: e.target.value})}
                    className="w-full bg-black/5 border border-black/5 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-gold transition-colors text-text-primary appearance-none font-medium"
                  >
                    <option value="Personal">Personal</option>
                    <option value="Financial">Financial</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-text-secondary mb-2">Deadline</label>
                  <input 
                    type="text" 
                    value={formData.deadline}
                    onChange={e => setFormData({...formData, deadline: e.target.value})}
                    required
                    className="w-full bg-black/5 border border-black/5 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-gold transition-colors text-text-primary font-medium"
                    placeholder="Dec 2026"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-text-secondary mb-2 text-nowrap">Saved ($)</label>
                  <input 
                    type="number" 
                    min="0"
                    value={formData.currentAmount}
                    onChange={e => setFormData({...formData, currentAmount: Number(e.target.value)})}
                    required
                    className="w-full bg-black/5 border border-black/5 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-gold transition-colors text-text-primary font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-text-secondary mb-2 text-nowrap">Target ($)</label>
                  <input 
                    type="number" 
                    min="1"
                    value={formData.targetAmount}
                    onChange={e => setFormData({...formData, targetAmount: Number(e.target.value)})}
                    required
                    className="w-full bg-black/5 border border-black/5 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-gold transition-colors text-text-primary font-medium"
                  />
                </div>
                <div className="col-span-2 lg:col-span-1">
                  <label className="block text-xs font-bold uppercase tracking-widest text-text-secondary mb-2">Color</label>
                  <select 
                    value={formData.color}
                    onChange={e => setFormData({...formData, color: e.target.value})}
                    className="w-full bg-black/5 border border-black/5 rounded-xl px-4 py-3 focus:outline-none focus:border-accent-gold transition-colors text-text-primary appearance-none font-medium"
                  >
                    <option value="#D4AF37">Gold</option>
                    <option value="#0F766E">Teal</option>
                    <option value="#E11D48">Rose</option>
                    <option value="#475569">Slate</option>
                  </select>
                </div>
              </div>
              
              <button 
                type="submit"
                className="w-full py-4 mt-8 bg-accent-gold text-bg-primary rounded-xl font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 tonal-depth"
              >
                {editingGoal ? 'Save Changes' : 'Create Goal'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
