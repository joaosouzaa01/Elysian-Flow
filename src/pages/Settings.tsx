import React from 'react';
import { User, Mail, Shield, Bell, Moon, CreditCard, Crown, ChevronRight, LogOut, Camera, Globe, Lock } from 'lucide-react';
import { motion } from 'motion/react';

export const Settings: React.FC = () => {
  const sections = [
    {
      title: 'Account & Profile',
      items: [
        { icon: User, label: 'Personal Information', value: 'Alex Rivera', color: 'text-accent-gold' },
        { icon: Mail, label: 'Email Address', value: 'alex@rivera.com', color: 'text-accent-gold' },
        { icon: Crown, label: 'Subscription Plan', value: 'Premium Life OS', color: 'text-accent-gold' },
      ]
    },
    {
      title: 'Security',
      items: [
        { icon: Lock, label: 'Password', value: 'Last changed 3 months ago', color: 'text-accent-teal' },
        { icon: Shield, label: 'Two-Factor Authentication', value: 'Enabled', color: 'text-accent-teal' },
      ]
    },
    {
      title: 'Preferences',
      items: [
        { icon: Moon, label: 'Appearance', value: 'Dark Mode (Default)', color: 'text-text-secondary' },
        { icon: Bell, label: 'Notifications', value: 'Smart Alerts Only', color: 'text-text-secondary' },
        { icon: Globe, label: 'Language & Region', value: 'English (US)', color: 'text-text-secondary' },
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      {/* Header */}
      <header>
        <h1 className="text-4xl font-display font-bold tracking-tight mb-2">Settings</h1>
        <p className="text-text-secondary text-lg">Manage your account preferences and system configuration.</p>
      </header>

      {/* Profile Header */}
      <div className="glass-card p-8 tonal-depth flex flex-col md:flex-row items-center gap-8 bg-bg-secondary/60">
        <div className="relative group">
          <div className="w-32 h-32 rounded-full bg-black/10 flex items-center justify-center overflow-hidden border-4 border-accent-gold/20">
            <User className="w-16 h-16 text-text-secondary" />
          </div>
          <button className="absolute bottom-0 right-0 p-2 bg-accent-gold text-bg-primary rounded-full shadow-lg hover:scale-110 transition-all duration-300">
            <Camera className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
            <h2 className="text-3xl font-display font-bold">Alex Rivera</h2>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent-gold/10 text-accent-gold text-xs font-bold uppercase tracking-widest rounded-full border border-accent-gold/20">
              <Crown className="w-3 h-3" /> Premium
            </span>
          </div>
          <p className="text-text-secondary mb-6">Product Designer & Strategic Thinker. Manifesting a life of flow and purpose.</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <button className="px-6 py-2 bg-accent-gold text-bg-primary rounded-xl font-bold text-sm hover:scale-[1.02] transition-all duration-300">
              Edit Profile
            </button>
            <button className="px-6 py-2 bg-black/5 border border-black/10 text-text-primary rounded-xl font-bold text-sm hover:bg-black/10 transition-all duration-300">
              View Public Page
            </button>
          </div>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="space-y-8">
        {sections.map((section, idx) => (
          <div key={idx} className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-text-secondary ml-2">
              {section.title}
            </h3>
            <div className="glass-card overflow-hidden tonal-depth">
              {section.items.map((item, itemIdx) => (
                <button
                  key={itemIdx}
                  className={`w-full flex items-center justify-between p-6 hover:bg-black/5 transition-all duration-300 group ${
                    itemIdx !== section.items.length - 1 ? 'border-b border-black/5' : ''
                  }`}
                >
                  <div className="flex items-center gap-5">
                    <div className={`p-3 bg-black/5 rounded-2xl group-hover:scale-110 transition-all duration-300 ${item.color}`}>
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-lg">{item.label}</p>
                      <p className="text-sm text-text-secondary">{item.value}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-text-secondary group-hover:text-text-primary group-hover:translate-x-1 transition-all duration-300" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Billing Card */}
      <div className="glass-card p-8 tonal-depth bg-accent-teal/10 border-accent-teal/20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="p-4 bg-accent-teal/20 rounded-2xl">
              <CreditCard className="w-8 h-8 text-accent-teal" />
            </div>
            <div>
              <h3 className="text-xl font-display font-bold">Billing & Subscription</h3>
              <p className="text-text-secondary">Next billing date: April 15, 2026</p>
            </div>
          </div>
          <button className="px-8 py-3 bg-accent-teal text-white rounded-xl font-bold hover:scale-[1.02] transition-all duration-300">
            Manage Billing
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="pt-10 border-t border-black/5 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-display font-bold text-accent-rose">Danger Zone</h3>
          <p className="text-text-secondary text-sm">Once you delete your account, there is no going back. Please be certain.</p>
        </div>
        <button className="px-8 py-4 bg-accent-rose/10 border border-accent-rose/20 text-accent-rose rounded-2xl font-bold hover:bg-accent-rose hover:text-white transition-all duration-300">
          Delete Account
        </button>
      </div>

      <div className="text-center pt-10 pb-20">
        <button className="inline-flex items-center gap-2 text-text-secondary hover:text-accent-rose transition-colors font-medium">
          <LogOut className="w-5 h-5" /> Sign Out of All Devices
        </button>
        <p className="text-[10px] text-text-secondary/40 uppercase tracking-[0.3em] mt-8">
          Elysian Flow OS v1.0.4 • Crafted for Excellence
        </p>
      </div>
    </div>
  );
};
