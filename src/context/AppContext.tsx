import React, { createContext, useContext, useState, ReactNode } from 'react';

// Models
export interface Task {
  id: number;
  title: string;
  category: string;
  time: string;
  done: boolean;
}

export interface Goal {
  id: number;
  type: string;
  title: string;
  currentAmount: number;
  targetAmount: number;
  deadline: string;
  icon: string;
  color: string;
}

export interface Investment {
  id: number;
  title: string;
  amount: number;
  date: string;
  category: string;
}

interface AppContextType {
  // Tasks
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  
  // Goals
  goals: Goal[];
  setGoals: React.Dispatch<React.SetStateAction<Goal[]>>;
  
  // Investments
  investments: Investment[];
  setInvestments: React.Dispatch<React.SetStateAction<Investment[]>>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: 'Morning Run (5km)', category: 'Health', time: '07:00 AM', done: true },
    { id: 2, title: 'Q2 Strategy Review', category: 'Work', time: '10:00 AM', done: true },
    { id: 3, title: 'Client Presentation', category: 'Work', time: '02:00 PM', done: false },
    { id: 4, title: 'Philosophy Masterclass', category: 'Personal', time: '04:00 PM', done: false },
    { id: 5, title: 'Evening Meditation', category: 'Health', time: '09:00 PM', done: false },
  ]);

  const [goals, setGoals] = useState<Goal[]>([
    { id: 1, type: 'Personal', title: 'Emergency Reserve', currentAmount: 8500, targetAmount: 10000, deadline: 'Sep 2026', icon: 'Activity', color: '#0F766E' },
    { id: 2, type: 'Personal', title: 'Dream Vacation', currentAmount: 2100, targetAmount: 5000, deadline: 'Dec 2026', icon: 'Target', color: '#D4AF37' },
    { id: 3, type: 'Financial', title: 'First Home Deposit', currentAmount: 39000, targetAmount: 50000, deadline: 'Jun 2027', icon: 'DollarSign', color: '#D4AF37' },
    { id: 4, type: 'Financial', title: 'Venture Fund', currentAmount: 1500, targetAmount: 10000, deadline: 'Dec 2028', icon: 'TrendingUp', color: '#E11D48' },
  ]);

  const [investments, setInvestments] = useState<Investment[]>([
    { id: 1, title: 'Tesouro Direto Selic', amount: 5000.00, date: 'Hoje', category: 'Renda Fixa' },
    { id: 2, title: 'Fundo Imobiliário MXRF11', amount: 1050.50, date: 'Ontem', category: 'FIIs' },
    { id: 3, title: 'Ações PETR4', amount: -600.00, date: '29 Mar', category: 'Ações' },
  ]);

  return (
    <AppContext.Provider value={{
      tasks, setTasks,
      goals, setGoals,
      investments, setInvestments
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
