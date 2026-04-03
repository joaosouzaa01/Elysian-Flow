import React, { useState, useRef } from 'react';
import { NotebookPen, DollarSign, Plus, Search, Filter, ArrowUpRight, ArrowDownRight, TrendingUp, Trash2, X } from 'lucide-react';

export const NotepadFinance: React.FC = () => {
  // --------- NOTES STATE ---------
  const [notes, setNotes] = useState([
    { id: 1, title: 'Q2 Strategy Ideas', date: 'Mar 28, 2026', preview: 'Focus on expansion in the European market with a new digital-first approach...', category: 'Work' },
    { id: 2, title: 'Philosophy Reading List', date: 'Mar 25, 2026', preview: '1. Meditations - Marcus Aurelius 2. Beyond Good and Evil - Nietzsche...', category: 'Personal' },
    { id: 3, title: 'Venture Fund Thesis', date: 'Mar 20, 2026', preview: 'The next decade will be defined by decentralized energy and AI-driven logistics...', category: 'Finance' },
  ]);

  const [activeNoteId, setActiveNoteId] = useState<number | null>(null);
  const [editorTitle, setEditorTitle] = useState('');
  const [editorContent, setEditorContent] = useState('');
  const [editorCategory, setEditorCategory] = useState('Work');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const titleInputRef = useRef<HTMLInputElement>(null);

  // --------- FINANCE STATE ---------
  const [spending, setSpending] = useState([
    { id: 1, title: 'Philosophy Masterclass', amount: -299.00, date: 'Today', category: 'Education' },
    { id: 2, title: 'Venture Fund Dividend', amount: 1250.00, date: 'Yesterday', category: 'Investment' },
    { id: 3, title: 'Organic Grocery Store', amount: -145.50, date: 'Mar 29', category: 'Health' },
    { id: 4, title: 'Morning Run Gear', amount: -89.00, date: 'Mar 28', category: 'Health' },
  ]);

  const [isFinanceModalOpen, setIsFinanceModalOpen] = useState(false);
  const [activeSpendingId, setActiveSpendingId] = useState<number | null>(null);
  const [financeTitle, setFinanceTitle] = useState('');
  const [financeAmount, setFinanceAmount] = useState<number | ''>('');
  const [financeCategory, setFinanceCategory] = useState('Health');
  const [financeType, setFinanceType] = useState<'expense' | 'income'>('expense');
  const financeTitleRef = useRef<HTMLInputElement>(null);

  // --------- NOTE HANDLERS ---------
  const handleCreateNewNote = () => {
    setActiveNoteId(null);
    setEditorTitle('');
    setEditorContent('');
    setEditorCategory('Work');
    setIsModalOpen(true);
    setTimeout(() => {
      titleInputRef.current?.focus();
    }, 50);
  };

  const handleEditNote = (note: any) => {
    setActiveNoteId(note.id);
    setEditorTitle(note.title);
    setEditorContent(note.preview); 
    setEditorCategory(note.category);
    setIsModalOpen(true);
  };

  const handleDeleteNote = (id: number) => {
    setNotes(notes.filter(n => n.id !== id));
    if (activeNoteId === id) setIsModalOpen(false);
  };

  const handleSaveNote = () => {
    if (!editorTitle.trim() && !editorContent.trim()) return;
    
    const plainTitle = editorTitle.trim() || 'Untitled Note';
    const newNote = {
      id: activeNoteId || Date.now(),
      title: plainTitle,
      date: new Date().toLocaleDateString('pt-BR', { month: 'short', day: 'numeric', year: 'numeric' }),
      preview: editorContent.trim(),
      category: editorCategory
    };

    if (activeNoteId) {
      setNotes(notes.map(n => n.id === activeNoteId ? newNote : n));
    } else {
      setNotes([newNote, ...notes]);
      setActiveNoteId(newNote.id);
    }
    setIsModalOpen(false);
  };

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    n.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // --------- FINANCE HANDLERS ---------
  const handleCreateNewFinance = () => {
    setActiveSpendingId(null);
    setFinanceTitle('');
    setFinanceAmount('');
    setFinanceCategory('Health');
    setFinanceType('expense');
    setIsFinanceModalOpen(true);
    setTimeout(() => financeTitleRef.current?.focus(), 50);
  };

  const handleEditFinance = (item: any) => {
    setActiveSpendingId(item.id);
    setFinanceTitle(item.title);
    setFinanceAmount(Math.abs(item.amount));
    setFinanceCategory(item.category);
    setFinanceType(item.amount > 0 ? 'income' : 'expense');
    setIsFinanceModalOpen(true);
  };

  const handleDeleteFinance = (id: number) => {
    setSpending(spending.filter(s => s.id !== id));
    if (activeSpendingId === id) setIsFinanceModalOpen(false);
  };

  const handleSaveFinance = () => {
    if (!financeTitle.trim() || financeAmount === '') return;
    
    const finalAmount = financeType === 'expense' ? -Math.abs(Number(financeAmount)) : Math.abs(Number(financeAmount));
    
    const newItem = {
      id: activeSpendingId || Date.now(),
      title: financeTitle.trim(),
      amount: finalAmount,
      date: new Date().toLocaleDateString('pt-BR', { month: 'short', day: 'numeric' }),
      category: financeCategory
    };

    if (activeSpendingId) {
      setSpending(spending.map(s => s.id === activeSpendingId ? newItem : s));
    } else {
      setSpending([newItem, ...spending]);
    }
    setIsFinanceModalOpen(false);
  };

  const formatBRL = (value: number) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const totalIncome = spending.filter(s => s.amount > 0).reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpenses = Math.abs(spending.filter(s => s.amount < 0).reduce((acc, curr) => acc + curr.amount, 0));
  const netSavings = totalIncome - totalExpenses;

  // --------- JSX RENDER ---------
  return (
    <div className="max-w-7xl mx-auto space-y-10 relative">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-display font-bold tracking-tight mb-2">Notepad & Finance</h1>
          <p className="text-text-secondary text-lg">Manage your thoughts and resources in one fluid space.</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={handleCreateNewNote}
            className="flex items-center gap-3 px-6 py-4 bg-bg-secondary border border-border-subtle text-text-primary rounded-2xl font-bold text-lg hover:bg-black/5 transition-all duration-300 tonal-depth"
          >
            <Plus className="w-6 h-6" />
            New Note
          </button>
          <button 
            onClick={handleCreateNewFinance}
            className="flex items-center gap-3 px-6 py-4 bg-accent-gold text-bg-primary rounded-2xl font-bold text-lg hover:scale-[1.02] transition-all duration-300 tonal-depth"
          >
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
                <div className="relative group flex items-center">
                  <input 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search notes..."
                    className="w-0 opacity-0 group-hover:w-48 group-hover:opacity-100 group-hover:px-4 focus:w-48 focus:opacity-100 focus:px-4 px-0 py-2 bg-black/5 rounded-xl text-sm transition-all duration-300 outline-none text-text-primary h-[44px]"
                  />
                  <button className="p-3 bg-black/5 rounded-xl text-text-secondary hover:text-text-primary z-10">
                    <Search className="w-5 h-5" />
                  </button>
                </div>
                <button className="p-3 bg-black/5 rounded-xl text-text-secondary hover:text-text-primary">
                  <Filter className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[700px] overflow-y-auto no-scrollbar">
              {filteredNotes.map((note) => (
                <div 
                  key={note.id} 
                  onClick={() => handleEditNote(note)}
                  className="group p-6 bg-black/5 border border-black/5 hover:bg-black/10 rounded-3xl transition-all duration-300 cursor-pointer tonal-depth"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-accent-gold">{note.category}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-text-secondary">{note.date}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-display font-bold mb-3 group-hover:text-accent-gold transition-colors">{note.title}</h3>
                  <p className="text-sm text-text-secondary line-clamp-3 mb-6 break-words">{note.preview}</p>
                  <button className="flex items-center gap-2 text-sm font-bold text-text-primary opacity-0 group-hover:opacity-100 transition-all duration-300">
                    Open Editor <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <div 
                onClick={handleCreateNewNote}
                className="p-6 bg-black/5 rounded-3xl border border-dashed border-black/20 flex flex-col items-center justify-center text-center group hover:border-accent-gold transition-all duration-300 cursor-pointer min-h-[220px]"
              >
                <div className="w-12 h-12 bg-black/5 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300">
                  <Plus className="w-6 h-6 text-text-secondary group-hover:text-accent-gold" />
                </div>
                <p className="text-sm font-bold text-text-secondary group-hover:text-text-primary">Create New Note</p>
              </div>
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
              <span className="text-xs font-bold text-text-primary uppercase tracking-widest">Monthly Success</span>
            </div>
            <h3 className="text-sm font-bold text-text-primary/60 uppercase tracking-widest mb-2">Net Savings</h3>
            <p className="text-5xl font-display font-bold text-text-primary mb-6">{formatBRL(netSavings)}</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-black/10 rounded-2xl">
                <p className="text-[10px] text-text-primary/60 uppercase tracking-widest mb-1">Income</p>
                <p className="text-xl font-bold text-text-primary">{formatBRL(totalIncome)}</p>
              </div>
              <div className="p-4 bg-black/10 rounded-2xl">
                <p className="text-[10px] text-text-primary/60 uppercase tracking-widest mb-1">Expenses</p>
                <p className="text-xl font-bold text-text-primary">{formatBRL(totalExpenses)}</p>
              </div>
            </div>
          </div>

          {/* Recent Spending */}
          <div className="glass-card p-8 tonal-depth">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-display font-bold">Recent Spending</h2>
              <button 
                onClick={handleCreateNewFinance}
                className="text-sm font-bold text-accent-gold flex items-center gap-2 hover:gap-3 transition-all duration-300"
              >
                <Plus className="w-4 h-4" /> Add 
              </button>
            </div>
            <div className="space-y-4 max-h-[500px] overflow-y-auto no-scrollbar pr-2">
              {spending.map((item) => (
                <div 
                  key={item.id} 
                  onClick={() => handleEditFinance(item)}
                  className="flex items-center justify-between p-5 bg-black/5 rounded-2xl border border-black/5 hover:bg-black/10 transition-all duration-300 cursor-pointer group"
                >
                  <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center ${item.amount > 0 ? 'bg-accent-teal/20 text-accent-teal' : 'bg-accent-rose/20 text-accent-rose'}`}>
                      {item.amount > 0 ? <ArrowUpRight className="w-6 h-6" /> : <ArrowDownRight className="w-6 h-6" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg group-hover:text-accent-gold transition-colors line-clamp-1">{item.title}</h4>
                      <p className="text-sm text-text-secondary">{item.date} • {item.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-lg shrink-0 pl-2 font-bold ${item.amount > 0 ? 'text-accent-teal' : 'text-text-primary'}`}>
                      {item.amount > 0 ? '+' : ''}{formatBRL(item.amount).replace('-R$', '- R$')}
                    </span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleDeleteFinance(item.id); }}
                      className="p-1.5 text-text-secondary hover:text-accent-rose opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-lg hover:bg-accent-rose/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              {spending.length === 0 && (
                <p className="text-center text-text-secondary py-10 font-bold">No transactions yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal / Popup for Add/Edit Note */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div 
            className="bg-bg-primary w-full max-w-2xl rounded-3xl p-8 border border-black/5 tonal-depth relative shadow-2xl animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 text-text-secondary hover:text-text-primary transition-colors p-2"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center justify-between mb-6 pr-10">
              <h3 className="text-2xl font-display font-bold text-text-primary">
                {activeNoteId ? 'Edit Note' : 'New Note'}
              </h3>
            </div>
            
            <input 
              ref={titleInputRef}
              type="text" 
              value={editorTitle}
              onChange={(e) => setEditorTitle(e.target.value)}
              className="w-full bg-transparent border-none text-2xl font-bold focus:outline-none mb-6 placeholder-text-secondary/50 text-text-primary"
              placeholder="Note Title..."
            />
            
            <textarea 
              value={editorContent}
              onChange={(e) => setEditorContent(e.target.value)}
              className="w-full h-64 bg-black/5 border border-black/5 rounded-2xl p-6 text-lg focus:outline-none focus:border-accent-gold transition-all duration-300 resize-none text-text-primary"
              placeholder="What's on your mind?"
            />
            
            <div className="flex items-center justify-between mt-6">
              <div className="flex items-center gap-3">
                <select 
                  value={editorCategory}
                  onChange={(e) => setEditorCategory(e.target.value)}
                  className="p-3 bg-black/5 rounded-xl text-text-secondary hover:text-text-primary focus:outline-none appearance-none cursor-pointer border border-transparent focus:border-accent-gold transition-colors font-bold"
                >
                  <option value="Work">Work</option>
                  <option value="Personal">Personal</option>
                  <option value="Finance">Finance</option>
                  <option value="Health">Health</option>
                  <option value="Education">Education</option>
                </select>
                <div className="p-3 bg-black/5 rounded-xl text-text-secondary">
                  <NotebookPen className="w-5 h-5" />
                </div>
              </div>
              <div className="flex items-center gap-3">
                {activeNoteId && (
                  <button 
                    onClick={() => handleDeleteNote(activeNoteId)}
                    className="px-4 py-3 text-accent-rose hover:bg-accent-rose/10 rounded-xl font-bold text-sm transition-colors flex items-center gap-2 mr-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                )}
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-3 text-text-secondary hover:text-text-primary font-bold text-sm transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSaveNote}
                  className="px-8 py-3 bg-accent-gold text-bg-primary rounded-xl font-bold text-sm hover:scale-[1.02] transition-all duration-300 tonal-depth"
                >
                  Save Note
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal / Popup for Add/Edit Finance Transaction */}
      {isFinanceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div 
            className="bg-bg-primary w-full max-w-lg rounded-3xl p-8 border border-black/5 tonal-depth relative shadow-2xl animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setIsFinanceModalOpen(false)}
              className="absolute top-6 right-6 text-text-secondary hover:text-text-primary transition-colors p-2"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-2xl font-display font-bold text-text-primary mb-6 pr-10">
              {activeSpendingId ? 'Edit Transaction' : 'Log Finance'}
            </h3>
            
            <div className="space-y-4">
              <input 
                ref={financeTitleRef}
                type="text" 
                value={financeTitle}
                onChange={(e) => setFinanceTitle(e.target.value)}
                className="w-full bg-black/5 border border-black/5 rounded-2xl p-4 text-lg focus:outline-none focus:border-accent-gold transition-all duration-300 text-text-primary"
                placeholder="Description (e.g. Market, Salary)..."
              />
              
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary font-bold">R$</span>
                  <input 
                    type="number" 
                    value={financeAmount}
                    onChange={(e) => setFinanceAmount(e.target.value ? Number(e.target.value) : '')}
                    className="w-full bg-black/5 border border-black/5 rounded-2xl p-4 pl-12 text-lg focus:outline-none focus:border-accent-gold transition-all duration-300 text-text-primary"
                    placeholder="0.00"
                  />
                </div>
                
                <select 
                  value={financeType}
                  onChange={(e) => setFinanceType(e.target.value as 'income' | 'expense')}
                  className="w-full bg-black/5 border border-black/5 rounded-2xl p-4 text-lg focus:outline-none focus:border-accent-gold transition-all duration-300 font-bold appearance-none cursor-pointer"
                >
                  <option value="expense" className="text-accent-rose">Expense (Out)</option>
                  <option value="income" className="text-accent-teal">Income (In)</option>
                </select>
              </div>

              <select 
                value={financeCategory}
                onChange={(e) => setFinanceCategory(e.target.value)}
                className="w-full bg-black/5 border border-black/5 rounded-2xl p-4 text-lg focus:outline-none focus:border-accent-gold transition-all duration-300 text-text-secondary font-bold appearance-none cursor-pointer"
              >
                <option value="Health">Health</option>
                <option value="Work">Work</option>
                <option value="Investment">Investment</option>
                <option value="Education">Education</option>
                <option value="Personal">Personal</option>
                <option value="Home">Home</option>
              </select>
            </div>

            <div className="flex items-center justify-end gap-3 mt-8">
              {activeSpendingId && (
                <button 
                  onClick={() => handleDeleteFinance(activeSpendingId)}
                  className="px-4 py-3 text-accent-rose hover:bg-accent-rose/10 rounded-xl font-bold text-sm transition-colors flex items-center gap-2 mr-auto"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              )}
              <button 
                onClick={() => setIsFinanceModalOpen(false)}
                className="px-6 py-3 text-text-secondary hover:text-text-primary font-bold text-sm transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleSaveFinance}
                className="px-8 py-3 bg-accent-gold text-bg-primary rounded-xl font-bold text-sm hover:scale-[1.02] transition-all duration-300 tonal-depth"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
