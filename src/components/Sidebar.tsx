import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, Target, NotebookPen, Settings, LogOut, User, LineChart, ShieldCheck } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: CheckSquare, label: 'Daily Tasks', path: '/tasks' },
    { icon: Target, label: 'Goals Manager', path: '/goals' },
    { icon: NotebookPen, label: 'Notepad & Finance', path: '/notepad' },
    { icon: LineChart, label: 'Investments', path: '/investments' },
    { icon: ShieldCheck, label: 'Admin Panel', path: '/admin' },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-72 h-screen bg-bg-secondary border-r border-border-subtle p-8 fixed left-0 top-0 z-50">
      <div className="flex items-center gap-3 mb-12">
        <div className="w-10 h-10 bg-accent-gold rounded-xl flex items-center justify-center">
          <Target className="text-bg-primary w-6 h-6" />
        </div>
        <h1 className="text-xl font-display font-bold tracking-tight">Elysian Flow</h1>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 ${
                isActive
                  ? 'bg-accent-gold/10 text-accent-gold'
                  : 'text-text-secondary hover:bg-black/5 hover:text-text-primary'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-8 border-t border-border-subtle space-y-2">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 ${
              isActive
                ? 'bg-accent-gold/10 text-accent-gold'
                : 'text-text-secondary hover:bg-black/5 hover:text-text-primary'
            }`
          }
        >
          <Settings className="w-5 h-5" />
          <span className="font-medium">Settings</span>
        </NavLink>
        <div className="flex items-center gap-4 px-4 py-3.5 mt-4">
          <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center overflow-hidden">
            <User className="w-6 h-6 text-text-secondary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">Alex Rivera</p>
            <p className="text-xs text-text-secondary truncate">Premium OS</p>
          </div>
          <button className="text-text-secondary hover:text-accent-rose transition-colors">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </aside>
  );
};
