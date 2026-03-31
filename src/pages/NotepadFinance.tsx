import React from 'react';
import { NotebookPen, DollarSign, Plus, Search, Filter, MoreVertical, ArrowUpRight, ArrowDownRight, TrendingUp, Calendar } from 'lucide-react';

export const NotepadFinance: React.FC = () => {
  const recentNotes = [
    { title: 'Q2 Strategy Ideas', date: 'Mar 28, 2026', preview: 'Focus on expansion in the European market with a new digital-first approach...', category: 'Work' },
    { title: 'Philosophy Reading List', date: 'Mar 25, 2026', preview: '1. Meditations - Marcus Aurelius 2. Beyond Good and Evil - Nietzsche...', category: 'Personal' },
    { title: 'Venture Fund Thesis', date: 'Mar 20, 2026', preview: 'The next decade will be defined by decentralized energy and AI-driven logistics...', category: 'Finance' },
  ];

  const recentSpending = [
    { title: 'Philosophy Masterclass', amount: -299.00, date: 'Today', category: 'Education' },
    { title: 'Venture Fund Dividend', amount: +1250.00, date: 'Yesterday', category: 'Investment' },
    { title: 'Organic Grocery Store', amount: -145.50, date: 'Mar 29', category: 'Health' },
    { title: 'Morning Run Gear', amount: -89.00, date: 'Mar 28', category: 'Health' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-10">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-display font-bold tracking-tight mb-2">Notepad & Finance</h1>
          <p className="text-text-secondary text-lg">Manage your thoughts and resources in one fluid space.</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-3 px-6 py-4 bg-bg-secondary border border-border-subtle text-text-primary rounded-2xl font-bold text-lg hover:bg-black/5 transition-all duration-300 tonal-depth">
            <Plus className="w-6 h-6" />
            New Note
          </button>
          <button className="flex items-center gap-3 px-6 py-4 bg-accent-gold text-bg-primary rounded-2xl font-bold text-lg hover:scale-[1.02] transition-all duration-300 tonal-depth">
            <DollarSign className="w-6 h-6" />
            Log Finance
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Notepad */}
        <div className="lg:col-span-7 space-y-8">
          <div className="glass-card p-8 tonal-depth">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-display font-bold">Recent Notes</h2>
              <div className="flex items-center gap-3">
                <button className="p-3 bg-black/5 rounded-xl text-text-secondary hover:text-text-primary">
                  <Search className="w-5 h-5" />
                </button>
                <button className="p-3 bg-black/5 rounded-xl text-text-secondary hover:text-text-primary">
                  <Filter className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recentNotes.map((note, i) => (
                <div key={i} className="group p-6 bg-black/5 rounded-3xl border border-black/5 hover:bg-black/10 transition-all duration-300 cursor-pointer tonal-depth">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-accent-gold">{note.category}</span>
                    <span className="text-xs text-text-secondary">{note.date}</span>
                  </div>
                  <h3 className="text-xl font-display font-bold mb-3 group-hover:text-accent-gold transition-colors">{note.title}</h3>
                  <p className="text-sm text-text-secondary line-clamp-3 mb-6">{note.preview}</p>
                  <button className="flex items-center gap-2 text-sm font-bold text-text-primary opacity-0 group-hover:opacity-100 transition-all duration-300">
                    Read More <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <div className="p-6 bg-black/5 rounded-3xl border border-dashed border-black/20 flex flex-col items-center justify-center text-center group hover:border-accent-gold transition-all duration-300 cursor-pointer">
                <div className="w-12 h-12 bg-black/5 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300">
                  <Plus className="w-6 h-6 text-text-secondary group-hover:text-accent-gold" />
                </div>
                <p className="text-sm font-bold text-text-secondary group-hover:text-text-primary">Create New Note</p>
              </div>
            </div>
          </div>

          {/* Quick Note Editor */}
          <div className="glass-card p-8 tonal-depth">
            <h3 className="text-xl font-display font-bold mb-6">Quick Thought</h3>
            <textarea 
              className="w-full h-40 bg-black/5 border border-black/5 rounded-2xl p-6 text-lg focus:outline-none focus:border-accent-gold transition-all duration-300 resize-none"
              placeholder="What's on your mind?"
            />
            <div className="flex items-center justify-between mt-6">
              <div className="flex items-center gap-3">
                <button className="p-3 bg-black/5 rounded-xl text-text-secondary hover:text-text-primary">
                  <NotebookPen className="w-5 h-5" />
                </button>
                <button className="p-3 bg-black/5 rounded-xl text-text-secondary hover:text-text-primary">
                  <Calendar className="w-5 h-5" />
                </button>
              </div>
              <button className="px-8 py-3 bg-accent-gold text-bg-primary rounded-xl font-bold text-sm hover:scale-[1.02] transition-all duration-300">
                Save Note
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Finance */}
        <div className="lg:col-span-5 space-y-8">
          {/* Finance Summary */}
          <div className="glass-card p-8 bg-accent-gold tonal-depth">
            <div className="flex items-center justify-between mb-8">
              <div className="p-3 bg-bg-primary rounded-2xl">
                <TrendingUp className="w-8 h-8 text-accent-gold" />
              </div>
              <span className="text-xs font-bold text-bg-primary uppercase tracking-widest">Monthly Success</span>
            </div>
            <h3 className="text-sm font-bold text-bg-primary/60 uppercase tracking-widest mb-2">Net Savings</h3>
            <p className="text-5xl font-display font-bold text-bg-primary mb-6">$4,820.50</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-bg-primary/10 rounded-2xl">
                <p className="text-[10px] text-bg-primary/60 uppercase tracking-widest mb-1">Income</p>
                <p className="text-xl font-bold text-bg-primary">$12,400</p>
              </div>
              <div className="p-4 bg-bg-primary/10 rounded-2xl">
                <p className="text-[10px] text-bg-primary/60 uppercase tracking-widest mb-1">Expenses</p>
                <p className="text-xl font-bold text-bg-primary">$7,579</p>
              </div>
            </div>
          </div>

          {/* Recent Spending */}
          <div className="glass-card p-8 tonal-depth">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-display font-bold">Recent Spending</h2>
              <button className="text-sm font-bold text-accent-gold flex items-center gap-2 hover:gap-3 transition-all duration-300">
                View All <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4">
              {recentSpending.map((item, i) => (
                <div key={i} className="flex items-center justify-between p-5 bg-black/5 rounded-2xl border border-black/5 hover:bg-black/10 transition-all duration-300 cursor-pointer">
                  <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.amount > 0 ? 'bg-accent-teal/20 text-accent-teal' : 'bg-accent-rose/20 text-accent-rose'}`}>
                      {item.amount > 0 ? <ArrowUpRight className="w-6 h-6" /> : <ArrowDownRight className="w-6 h-6" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{item.title}</h4>
                      <p className="text-sm text-text-secondary">{item.date} • {item.category}</p>
                    </div>
                  </div>
                  <span className={`text-lg font-bold ${item.amount > 0 ? 'text-accent-teal' : 'text-text-primary'}`}>
                    {item.amount > 0 ? '+' : ''}{item.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Finance Logger Form */}
          <div className="glass-card p-8 tonal-depth">
            <h3 className="text-xl font-display font-bold mb-6">Quick Log</h3>
            <div className="space-y-4">
              <input 
                type="text" 
                className="w-full bg-black/5 border border-black/5 rounded-2xl p-4 text-lg focus:outline-none focus:border-accent-gold transition-all duration-300"
                placeholder="Description"
              />
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="number" 
                  className="w-full bg-black/5 border border-black/5 rounded-2xl p-4 text-lg focus:outline-none focus:border-accent-gold transition-all duration-300"
                  placeholder="Amount"
                />
                <select className="w-full bg-black/5 border border-black/5 rounded-2xl p-4 text-lg focus:outline-none focus:border-accent-gold transition-all duration-300 text-text-secondary">
                  <option>Category</option>
                  <option>Health</option>
                  <option>Work</option>
                  <option>Investment</option>
                  <option>Education</option>
                </select>
              </div>
              <button className="w-full py-4 bg-bg-secondary border border-accent-gold text-accent-gold rounded-2xl font-bold text-lg hover:bg-accent-gold hover:text-bg-primary transition-all duration-300">
                Log Transaction
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
