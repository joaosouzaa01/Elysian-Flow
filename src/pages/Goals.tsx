import React from 'react';
import { Target, TrendingUp, DollarSign, Activity, Plus, MoreHorizontal, ArrowUpRight, ChevronRight } from 'lucide-react';

export const Goals: React.FC = () => {
  const personalGoals = [
    { title: 'Marathon Readiness', progress: 65, deadline: 'Sep 2026', icon: Activity, color: '#2D5A5A' },
    { title: 'Philosophy Master', progress: 42, deadline: 'Dec 2026', icon: Target, color: '#D4AF37' },
  ];

  const financialGoals = [
    { title: 'First Home Deposit', progress: 78, deadline: 'Jun 2027', icon: DollarSign, color: '#D4AF37' },
    { title: 'Venture Fund', progress: 15, deadline: 'Dec 2028', icon: TrendingUp, color: '#5A2D3C' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-10">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-display font-bold tracking-tight mb-2">Goals Manager</h1>
          <p className="text-text-secondary text-lg">Your long-term vision, broken down into actionable steps.</p>
        </div>
        <button className="flex items-center gap-3 px-8 py-4 bg-accent-gold text-bg-primary rounded-2xl font-bold text-lg hover:scale-[1.02] transition-all duration-300 tonal-depth">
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
          {personalGoals.map((goal, i) => (
            <div key={i} className="glass-card p-8 border-l-4 tonal-depth group hover:bg-black/10 transition-all duration-300 cursor-pointer" style={{ borderLeftColor: goal.color }}>
              <div className="flex items-center justify-between mb-8">
                <div className="p-3 bg-black/5 rounded-2xl group-hover:scale-110 transition-all duration-300">
                  <goal.icon className="w-8 h-8" style={{ color: goal.color }} />
                </div>
                <button className="p-2 text-text-secondary hover:text-text-primary">
                  <MoreHorizontal className="w-6 h-6" />
                </button>
              </div>
              <h3 className="text-2xl font-display font-bold mb-2">{goal.title}</h3>
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-text-secondary">Deadline: {goal.deadline}</p>
                <p className="text-lg font-bold" style={{ color: goal.color }}>{goal.progress}%</p>
              </div>
              <div className="w-full h-3 bg-black/5 rounded-full overflow-hidden">
                <div className="h-full transition-all duration-1000 ease-out" style={{ width: `${goal.progress}%`, backgroundColor: goal.color }} />
              </div>
            </div>
          ))}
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
          {financialGoals.map((goal, i) => (
            <div key={i} className="glass-card p-8 border-l-4 tonal-depth group hover:bg-black/10 transition-all duration-300 cursor-pointer" style={{ borderLeftColor: goal.color }}>
              <div className="flex items-center justify-between mb-8">
                <div className="p-3 bg-black/5 rounded-2xl group-hover:scale-110 transition-all duration-300">
                  <goal.icon className="w-8 h-8" style={{ color: goal.color }} />
                </div>
                <button className="p-2 text-text-secondary hover:text-text-primary">
                  <MoreHorizontal className="w-6 h-6" />
                </button>
              </div>
              <h3 className="text-2xl font-display font-bold mb-2">{goal.title}</h3>
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-text-secondary">Deadline: {goal.deadline}</p>
                <p className="text-lg font-bold" style={{ color: goal.color }}>{goal.progress}%</p>
              </div>
              <div className="w-full h-3 bg-black/5 rounded-full overflow-hidden">
                <div className="h-full transition-all duration-1000 ease-out" style={{ width: `${goal.progress}%`, backgroundColor: goal.color }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Vision Board */}
      <section className="glass-card p-10 tonal-depth bg-bg-secondary">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-display font-bold mb-2">Vision Board</h2>
            <p className="text-text-secondary">Visualize your future to manifest your goals.</p>
          </div>
          <button className="p-4 bg-black/5 rounded-2xl text-text-secondary hover:text-text-primary transition-all duration-300">
            <Plus className="w-6 h-6" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            'https://picsum.photos/seed/travel/400/400',
            'https://picsum.photos/seed/home/400/400',
            'https://picsum.photos/seed/fitness/400/400',
            'https://picsum.photos/seed/business/400/400',
          ].map((img, i) => (
            <div key={i} className="relative group overflow-hidden rounded-3xl aspect-square">
              <img src={img} alt="Vision" className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-6">
                <button className="w-full py-3 bg-text-primary text-bg-primary rounded-xl font-bold text-sm flex items-center justify-center gap-2">
                  Explore <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
