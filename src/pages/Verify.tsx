import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

export const Verify: React.FC = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(59);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.every(v => v)) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-accent-teal/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-accent-gold/5 blur-[120px] rounded-full" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full max-w-md glass-card p-10 tonal-depth relative z-10"
      >
        <div className="flex flex-col items-center text-center mb-10">
          <div className="w-16 h-16 bg-accent-teal rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_32px_rgba(45,90,90,0.2)]">
            <ShieldCheck className="text-bg-primary w-10 h-10" />
          </div>
          <h1 className="text-3xl font-display font-bold tracking-tight mb-2">Security Verification</h1>
          <p className="text-text-secondary">We've sent a 6-digit code to your registered email address.</p>
        </div>

        <form onSubmit={handleVerify} className="space-y-8">
          <div className="flex justify-between gap-2">
            {otp.map((digit, i) => (
              <input
                key={i}
                id={`otp-${i}`}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                className="w-12 h-16 bg-black/5 border border-black/5 rounded-xl text-center text-2xl font-bold focus:outline-none focus:border-accent-teal focus:bg-black/10 transition-all duration-300"
              />
            ))}
          </div>

          <div className="text-center">
            <p className="text-sm text-text-secondary mb-2">Didn't receive the code?</p>
            <button 
              type="button"
              disabled={timer > 0}
              className={`flex items-center gap-2 mx-auto font-bold text-sm transition-all duration-300 ${
                timer > 0 ? 'text-text-secondary opacity-50 cursor-not-allowed' : 'text-accent-teal hover:underline'
              }`}
            >
              <RefreshCw className={`w-4 h-4 ${timer > 0 ? 'animate-spin' : ''}`} />
              Resend Code {timer > 0 && `(${timer}s)`}
            </button>
          </div>

          <button 
            type="submit"
            disabled={!otp.every(v => v)}
            className="w-full py-4 bg-accent-teal text-bg-primary rounded-2xl font-bold text-lg hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100 transition-all duration-300 tonal-depth flex items-center justify-center gap-2"
          >
            Verify Identity <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        <div className="mt-10 text-center">
          <button 
            onClick={() => navigate('/login')}
            className="text-text-secondary text-sm hover:text-text-primary transition-colors"
          >
            Back to login
          </button>
        </div>
      </motion.div>
    </div>
  );
};
