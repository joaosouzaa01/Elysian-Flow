import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, Target, NotebookPen, LineChart } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: CheckSquare, label: 'Tasks', path: '/tasks' },
    { icon: Target, label: 'Goals', path: '/goals' },
    { icon: NotebookPen, label: 'Notes', path: '/notepad' },
    { icon: LineChart, label: 'Invest', path: '/investments' },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-20 bg-bg-secondary/80 backdrop-blur-2xl border-t border-border-subtle flex items-center justify-around px-6 z-50">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1.5 transition-all duration-300 ${
              isActive ? 'text-accent-gold' : 'text-text-secondary'
            }`
          }
        >
          <item.icon className="w-6 h-6" />
          <span className="text-[10px] font-medium uppercase tracking-widest">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};
