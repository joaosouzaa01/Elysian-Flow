import React from 'react';
import { ProgressRing } from '../components/ProgressRing';
import { TrendingUp, Bell, Calendar, ArrowRight, Activity, DollarSign, Target } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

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
  return (
    <div className="max-w-7xl mx-auto space-y-10">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-display font-bold tracking-tight mb-2">Good morning, Alex</h1>
          <p className="text-text-secondary text-lg">Your momentum is strong today. 82% of your daily focus is complete.</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-3 bg-bg-secondary border border-border-subtle rounded-2xl text-text-secondary hover:text-text-primary transition-all duration-300">
            <Bell className="w-6 h-6" />
          </button>
          <button className="p-3 bg-bg-secondary border border-border-subtle rounded-2xl text-text-secondary hover:text-text-primary transition-all duration-300">
            <Calendar className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Success Ring & Focus */}
        <div className="lg:col-span-4 glass-card p-8 flex flex-col items-center justify-center text-center tonal-depth">
          <ProgressRing progress={82} size={220} strokeWidth={12} color="#D4AF37">
            <div className="flex flex-col items-center">
              <span className="text-5xl font-display font-bold">82%</span>
              <span className="text-xs text-text-secondary uppercase tracking-widest mt-1">Success Rate</span>
            </div>
          </ProgressRing>
          <div className="mt-10 w-full space-y-4">
            <h3 className="text-lg font-display font-semibold text-left">Today's Focus</h3>
            <div className="space-y-3">
              {[
                { label: 'Morning Run (5km)', done: true },
                { label: 'Q2 Strategy Review', done: true },
                { label: 'Client Presentation', done: false },
              ].map((task, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-black/5 rounded-2xl border border-black/5">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${task.done ? 'bg-accent-gold border-accent-gold' : 'border-black/20'}`}>
                    {task.done && <Activity className="w-3 h-3 text-bg-primary" />}
                  </div>
                  <span className={`flex-1 text-left font-medium ${task.done ? 'text-text-secondary line-through' : 'text-text-primary'}`}>{task.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Goals & Finance */}
        <div className="lg:col-span-8 space-y-8">
          {/* Active Goals */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6 border-l-4 border-l-accent-teal tonal-depth">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-accent-teal/20 rounded-xl">
                  <Activity className="w-6 h-6 text-accent-teal" />
                </div>
                <span className="text-xs font-bold text-accent-teal uppercase tracking-widest">Personal</span>
              </div>
              <h3 className="text-xl font-display font-bold mb-2">Morning Run (5km)</h3>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-sm text-text-secondary mb-1">Weekly Progress</p>
                  <p className="text-2xl font-display font-bold">4/5 Days</p>
                </div>
                <div className="w-24 h-2 bg-black/5 rounded-full overflow-hidden">
                  <div className="h-full bg-accent-teal w-[80%]" />
                </div>
              </div>
            </div>

            <div className="glass-card p-6 border-l-4 border-l-accent-gold tonal-depth">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-accent-gold/20 rounded-xl">
                  <DollarSign className="w-6 h-6 text-accent-gold" />
                </div>
                <span className="text-xs font-bold text-accent-gold uppercase tracking-widest">Financial</span>
              </div>
              <h3 className="text-xl font-display font-bold mb-2">European Travel Fund</h3>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-sm text-text-secondary mb-1">Target: $12,000</p>
                  <p className="text-2xl font-display font-bold">$8,450</p>
                </div>
                <div className="w-24 h-2 bg-black/5 rounded-full overflow-hidden">
                  <div className="h-full bg-accent-gold w-[70%]" />
                </div>
              </div>
            </div>
          </div>

          {/* Spending Trend */}
          <div className="glass-card p-8 tonal-depth">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-display font-bold">Spending Trend</h3>
                <p className="text-sm text-text-secondary">Weekly financial momentum</p>
              </div>
              <div className="flex items-center gap-2 text-accent-teal">
                <TrendingUp className="w-5 h-5" />
                <span className="font-bold">+12% vs last week</span>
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
