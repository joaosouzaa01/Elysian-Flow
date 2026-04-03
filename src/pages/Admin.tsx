import React, { useState } from 'react';
import { Search, Filter, ShieldCheck, User, Trash2, Edit3, X, Crown, Users, TrendingUp } from 'lucide-react';

export const Admin: React.FC = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'Alex Rivera', email: 'alex@rivera.com', plan: 'Pro', role: 'User', status: 'Active', joinDate: 'Jan 15, 2026' },
    { id: 2, name: 'Sarah Chen', email: 'sarah.c@example.com', plan: 'Free', role: 'User', status: 'Active', joinDate: 'Feb 10, 2026' },
    { id: 3, name: 'Admin Account', email: 'admin@teste.com', plan: 'Lifetime', role: 'Admin', status: 'Active', joinDate: 'Jan 01, 2026' },
    { id: 4, name: 'Marcus Johnson', email: 'marcus.j@example.com', plan: 'Pro', role: 'User', status: 'Inactive', joinDate: 'Mar 05, 2026' },
    { id: 5, name: 'Emma Wilson', email: 'emma@domain.com', plan: 'Free', role: 'User', status: 'Active', joinDate: 'Mar 28, 2026' },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeUser, setActiveUser] = useState<any>(null);
  
  const [editPlan, setEditPlan] = useState('');
  const [editRole, setEditRole] = useState('');
  const [editStatus, setEditStatus] = useState('');

  const handleEdit = (user: any) => {
    setActiveUser(user);
    setEditPlan(user.plan);
    setEditRole(user.role);
    setEditStatus(user.status);
    setIsModalOpen(true);
  };

  const handleSave = () => {
    setUsers(users.map(u => 
      u.id === activeUser.id 
        ? { ...u, plan: editPlan, role: editRole, status: editStatus }
        : u
    ));
    setIsModalOpen(false);
  };

  const handleDelete = (id: number) => {
    setUsers(users.filter(u => u.id !== id));
    if (activeUser?.id === id) setIsModalOpen(false);
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPro = users.filter(u => u.plan === 'Pro' || u.plan === 'Lifetime').length;
  const totalActive = users.filter(u => u.status === 'Active').length;

  return (
    <div className="max-w-7xl mx-auto space-y-10 relative">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-display font-bold tracking-tight mb-2">Admin Dashboard</h1>
          <p className="text-text-secondary text-lg">Manage platform users, subscription plans, and permissions.</p>
        </div>
      </header>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="glass-card p-6 border border-accent-gold/20 bg-accent-gold/5 tonal-depth">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-accent-gold/20 rounded-xl text-accent-gold">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold">Total Users</h3>
          </div>
          <p className="text-4xl font-display font-bold text-text-primary">{users.length}</p>
        </div>

        <div className="glass-card p-6 border border-accent-teal/20 bg-accent-teal/5 tonal-depth">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-accent-teal/20 rounded-xl text-accent-teal">
              <Crown className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold">Premium Subs</h3>
          </div>
          <p className="text-4xl font-display font-bold text-text-primary">{totalPro}</p>
        </div>

        <div className="glass-card p-6 border border-black/5 tonal-depth">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-black/5 rounded-xl text-text-secondary">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold">Active Accounts</h3>
          </div>
          <p className="text-4xl font-display font-bold text-text-primary">{totalActive}</p>
        </div>
      </div>

      {/* Users Table */}
      <div className="glass-card p-8 tonal-depth">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <h2 className="text-2xl font-display font-bold">User Management</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search users..."
                className="w-full md:w-64 bg-black/5 border border-black/5 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-accent-gold transition-all duration-300"
              />
            </div>
            <button className="p-2 bg-black/5 rounded-xl text-text-secondary hover:text-text-primary transition-colors">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-black/10 text-sm text-text-secondary uppercase tracking-widest">
                <th className="pb-4 font-bold pl-4">User</th>
                <th className="pb-4 font-bold">Plan</th>
                <th className="pb-4 font-bold">Role</th>
                <th className="pb-4 font-bold">Status</th>
                <th className="pb-4 font-bold">Joined</th>
                <th className="pb-4 font-bold text-right pr-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-black/5 hover:bg-black/5 transition-colors group">
                  <td className="py-4 pl-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center text-text-secondary">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-text-primary">{user.name}</p>
                        <p className="text-xs text-text-secondary">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 text-xs font-bold rounded-full border ${
                      user.plan === 'Pro' || user.plan === 'Lifetime' 
                        ? 'bg-accent-gold/10 text-accent-gold border-accent-gold/20' 
                        : 'bg-black/5 text-text-secondary border-black/10'
                    }`}>
                      {user.plan}
                    </span>
                  </td>
                  <td className="py-4">
                    <span className={`flex items-center gap-1.5 text-sm font-bold ${user.role === 'Admin' ? 'text-accent-teal' : 'text-text-secondary'}`}>
                      {user.role === 'Admin' && <ShieldCheck className="w-4 h-4" />}
                      {user.role}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${user.status === 'Active' ? 'bg-accent-teal' : 'bg-accent-rose'}`} />
                      <span className="text-sm font-medium">{user.status}</span>
                    </div>
                  </td>
                  <td className="py-4 text-sm text-text-secondary">{user.joinDate}</td>
                  <td className="py-4 text-right pr-4">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleEdit(user)}
                        className="p-2 text-text-secondary hover:text-accent-gold bg-black/5 hover:bg-accent-gold/10 rounded-lg transition-colors"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(user.id)}
                        className="p-2 text-text-secondary hover:text-accent-rose bg-black/5 hover:bg-accent-rose/10 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredUsers.length === 0 && (
            <p className="text-center text-text-secondary py-10 font-bold">No users found.</p>
          )}
        </div>
      </div>

      {/* Editor Modal */}
      {isModalOpen && activeUser && (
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

            <h3 className="text-2xl font-display font-bold text-text-primary mb-2 pr-10">
              Edit User Settings
            </h3>
            <p className="text-sm text-text-secondary mb-8">{activeUser.name} ({activeUser.email})</p>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-text-secondary ml-1">Subscription Plan</label>
                <select 
                  value={editPlan}
                  onChange={(e) => setEditPlan(e.target.value)}
                  className="w-full bg-black/5 border border-black/5 rounded-2xl p-4 text-lg focus:outline-none focus:border-accent-gold transition-all duration-300 font-bold appearance-none cursor-pointer"
                >
                  <option value="Free">Free</option>
                  <option value="Pro">Pro</option>
                  <option value="Lifetime">Lifetime</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-text-secondary ml-1">Account Role</label>
                <select 
                  value={editRole}
                  onChange={(e) => setEditRole(e.target.value)}
                  className="w-full bg-black/5 border border-black/5 rounded-2xl p-4 text-lg focus:outline-none focus:border-accent-gold transition-all duration-300 font-bold appearance-none cursor-pointer"
                >
                  <option value="User">Standard User</option>
                  <option value="Admin">Administrator</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-text-secondary ml-1">Account Status</label>
                <select 
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  className="w-full bg-black/5 border border-black/5 rounded-2xl p-4 text-lg focus:outline-none focus:border-accent-gold transition-all duration-300 font-bold appearance-none cursor-pointer"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive / Suspended</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 mt-8">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-3 text-text-secondary hover:text-text-primary font-bold text-sm transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                className="px-8 py-3 bg-text-primary text-bg-primary rounded-xl font-bold text-sm hover:scale-[1.02] transition-all duration-300 tonal-depth"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
