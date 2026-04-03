import React, { useState, useRef } from 'react';
import { LineChart, Plus, Search, Filter, ArrowUpRight, ArrowDownRight, TrendingUp, Trash2, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const Investments: React.FC = () => {
  const { investments, setInvestments } = useAppContext();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [invTitle, setInvTitle] = useState('');
  const [invAmount, setInvAmount] = useState<number | ''>('');
  const [invCategory, setInvCategory] = useState('Renda Fixa');
  const [invType, setInvType] = useState<'aporte' | 'retirada'>('aporte');
  
  const titleRef = useRef<HTMLInputElement>(null);

  const handleCreate = () => {
    setActiveId(null);
    setInvTitle('');
    setInvAmount('');
    setInvCategory('Renda Fixa');
    setInvType('aporte');
    setIsModalOpen(true);
    setTimeout(() => titleRef.current?.focus(), 50);
  };

  const handleEdit = (item: any) => {
    setActiveId(item.id);
    setInvTitle(item.title);
    setInvAmount(Math.abs(item.amount));
    setInvCategory(item.category);
    setInvType(item.amount > 0 ? 'aporte' : 'retirada');
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    setInvestments(investments.filter(i => i.id !== id));
    if (activeId === id) setIsModalOpen(false);
  };

  const handleSave = () => {
    if (!invTitle.trim() || invAmount === '') return;
    
    // Aporte is positive mapped logically for investments, Retirada is negative
    const finalAmount = invType === 'retirada' ? -Math.abs(Number(invAmount)) : Math.abs(Number(invAmount));
    
    const newItem = {
      id: activeId || Date.now(),
      title: invTitle.trim(),
      amount: finalAmount,
      date: new Date().toLocaleDateString('pt-BR', { month: 'short', day: 'numeric' }),
      category: invCategory
    };

    if (activeId) {
      setInvestments(investments.map(i => i.id === activeId ? newItem : i));
    } else {
      setInvestments([newItem, ...investments]);
    }
    setIsModalOpen(false);
  };

  const formatBRL = (value: number) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const totalAportes = investments.filter(i => i.amount > 0).reduce((acc, curr) => acc + curr.amount, 0);
  const totalRetiradas = Math.abs(investments.filter(i => i.amount < 0).reduce((acc, curr) => acc + curr.amount, 0));
  const patrimonio = totalAportes - totalRetiradas;

  return (
    <div className="max-w-4xl mx-auto space-y-10 relative">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-display font-bold tracking-tight mb-2">Investimentos</h1>
          <p className="text-text-secondary text-lg">Gerencie seu portfólio e acompanhe seu patrimônio.</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={handleCreate}
            className="flex items-center gap-3 px-6 py-4 bg-accent-gold text-bg-primary rounded-2xl font-bold text-lg hover:scale-[1.02] transition-all duration-300 tonal-depth"
          >
            <LineChart className="w-6 h-6" />
            Novo Registro
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-8">
        {/* Summary Card */}
        <div className="glass-card p-8 bg-accent-gold tonal-depth">
          <div className="flex items-center justify-between mb-8">
            <div className="p-3 bg-bg-primary rounded-2xl">
              <TrendingUp className="w-8 h-8 text-accent-gold" />
            </div>
            <span className="text-xs font-bold text-text-primary uppercase tracking-widest">Resumo do Portfólio</span>
          </div>
          <h3 className="text-sm font-bold text-text-primary/60 uppercase tracking-widest mb-2">Patrimônio Líquido</h3>
          <p className="text-5xl font-display font-bold text-text-primary mb-6">{formatBRL(patrimonio)}</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-black/10 rounded-2xl">
              <p className="text-[10px] text-text-primary/60 uppercase tracking-widest mb-1">Total Aportado</p>
              <p className="text-xl font-bold text-text-primary">{formatBRL(totalAportes)}</p>
            </div>
            <div className="p-4 bg-black/10 rounded-2xl">
              <p className="text-[10px] text-text-primary/60 uppercase tracking-widest mb-1">Retiradas</p>
              <p className="text-xl font-bold text-text-primary">{formatBRL(totalRetiradas)}</p>
            </div>
          </div>
        </div>

        {/* Investment List */}
        <div className="glass-card p-8 tonal-depth">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-display font-bold">Histórico de Movimentações</h2>
            <button 
              onClick={handleCreate}
              className="text-sm font-bold text-accent-gold flex items-center gap-2 hover:gap-3 transition-all duration-300"
            >
              <Plus className="w-4 h-4" /> Adicionar 
            </button>
          </div>
          <div className="space-y-4 max-h-[600px] overflow-y-auto no-scrollbar pr-2">
            {investments.map((item) => (
              <div 
                key={item.id} 
                onClick={() => handleEdit(item)}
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
                    onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}
                    className="p-1.5 text-text-secondary hover:text-accent-rose opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-lg hover:bg-accent-rose/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            {investments.length === 0 && (
              <p className="text-center text-text-secondary py-10 font-bold">Nenhuma movimentação registrada.</p>
            )}
          </div>
        </div>
      </div>

      {/* Modal / Popup for Add/Edit Investment */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div 
            className="bg-bg-primary w-full max-w-lg rounded-3xl p-8 border border-black/5 tonal-depth relative shadow-2xl animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 text-text-secondary hover:text-text-primary transition-colors p-2"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-2xl font-display font-bold text-text-primary mb-6 pr-10">
              {activeId ? 'Editar Movimentação' : 'Novo Registro'}
            </h3>
            
            <div className="space-y-4">
              <input 
                ref={titleRef}
                type="text" 
                value={invTitle}
                onChange={(e) => setInvTitle(e.target.value)}
                className="w-full bg-black/5 border border-black/5 rounded-2xl p-4 text-lg focus:outline-none focus:border-accent-gold transition-all duration-300 text-text-primary"
                placeholder="Descrição (ex: Compra de MXRF11)..."
              />
              
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary font-bold">R$</span>
                  <input 
                    type="number" 
                    value={invAmount}
                    onChange={(e) => setInvAmount(e.target.value ? Number(e.target.value) : '')}
                    className="w-full bg-black/5 border border-black/5 rounded-2xl p-4 pl-12 text-lg focus:outline-none focus:border-accent-gold transition-all duration-300 text-text-primary"
                    placeholder="0.00"
                  />
                </div>
                
                <select 
                  value={invType}
                  onChange={(e) => setInvType(e.target.value as 'aporte' | 'retirada')}
                  className="w-full bg-black/5 border border-black/5 rounded-2xl p-4 text-lg focus:outline-none focus:border-accent-gold transition-all duration-300 font-bold appearance-none cursor-pointer"
                >
                  <option value="aporte" className="text-accent-teal">Aporte (In)</option>
                  <option value="retirada" className="text-accent-rose">Retirada (Out)</option>
                </select>
              </div>

              <select 
                value={invCategory}
                onChange={(e) => setInvCategory(e.target.value)}
                className="w-full bg-black/5 border border-black/5 rounded-2xl p-4 text-lg focus:outline-none focus:border-accent-gold transition-all duration-300 text-text-secondary font-bold appearance-none cursor-pointer"
              >
                <option value="Renda Fixa">Renda Fixa</option>
                <option value="Ações">Ações (B3)</option>
                <option value="FIIs">Fundos Imobiliários</option>
                <option value="Exterior">Exterior</option>
                <option value="Cripto">Criptomoedas</option>
                <option value="Outros">Outros</option>
              </select>
            </div>

            <div className="flex items-center justify-end gap-3 mt-8">
              {activeId && (
                <button 
                  onClick={() => handleDelete(activeId)}
                  className="px-4 py-3 text-accent-rose hover:bg-accent-rose/10 rounded-xl font-bold text-sm transition-colors flex items-center gap-2 mr-auto"
                >
                  <Trash2 className="w-4 h-4" />
                  Deletar
                </button>
              )}
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-3 text-text-secondary hover:text-text-primary font-bold text-sm transition-colors"
              >
                Cancelar
              </button>
              <button 
                onClick={handleSave}
                className="px-8 py-3 bg-accent-gold text-bg-primary rounded-xl font-bold text-sm hover:scale-[1.02] transition-all duration-300 tonal-depth"
              >
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
