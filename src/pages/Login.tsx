import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, ArrowRight, Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    // Mock Admin redirect logic for demonstration
    if (email === 'admin@teste.com' && password === 'admin123') {
      navigate('/admin');
      return;
    }

    navigate('/verify');
  };

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-accent-gold/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-accent-teal/5 blur-[120px] rounded-full" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-full max-w-md glass-card p-10 tonal-depth relative z-10"
      >
        <div className="flex flex-col items-center text-center mb-10">
          <div className="w-16 h-16 bg-accent-gold rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_32px_rgba(212,175,55,0.2)]">
            <Target className="text-bg-primary w-10 h-10" />
          </div>
          <h1 className="text-3xl font-display font-bold tracking-tight mb-2">Welcome Back</h1>
          <p className="text-text-secondary">Enter your credentials to access your Life OS.</p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-accent-rose/10 border border-accent-rose/20 rounded-xl flex items-start gap-3 text-accent-rose"
          >
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <p className="text-sm font-bold">{error}</p>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-text-secondary ml-1">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary group-focus-within:text-accent-gold transition-colors" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black/5 border border-black/5 rounded-2xl py-4 pl-12 pr-4 text-lg focus:outline-none focus:border-accent-gold transition-all duration-300"
                placeholder="alex@rivera.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-text-secondary ml-1">Password</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary group-focus-within:text-accent-gold transition-colors" />
              <input 
                type={showPassword ? 'text' : 'password'} 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black/5 border border-black/5 rounded-2xl py-4 pl-12 pr-12 text-lg focus:outline-none focus:border-accent-gold transition-all duration-300"
                placeholder="••••••••"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" className="w-4 h-4 rounded border-black/10 bg-black/5 text-accent-gold focus:ring-accent-gold" />
              <span className="text-text-secondary group-hover:text-text-primary transition-colors">Remember me</span>
            </label>
            <button type="button" className="text-accent-gold font-bold hover:underline">Forgot password?</button>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-accent-gold text-bg-primary rounded-2xl font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 tonal-depth flex items-center justify-center gap-2 mt-8"
          >
            Sign In <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-text-secondary text-sm">
            Don't have an account? <button type="button" onClick={() => navigate('/register')} className="text-accent-gold font-bold hover:underline">Create one</button>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
