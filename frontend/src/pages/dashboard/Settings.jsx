import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import {
  Settings as SettingsIcon,
  Moon,
  Sun,
  Bell,
  Download,
  Shield,
  CheckCircle2
} from 'lucide-react';

const Settings = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const { user } = useAuth();

  const [emailAlerts, setEmailAlerts] = useState(true);
  const [streakReminders, setStreakReminders] = useState(true);
  const [deadlineAlerts, setDeadlineAlerts] = useState(true);

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-2">
          <SettingsIcon className="text-[#00BFA5]" size={28} /> Account & Platform Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Customize your PrepGo workspace appearance, notification preferences, and data privacy.
        </p>
      </div>

      {/* Theme Preference */}
      <div className="rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 shadow-sm space-y-4">
        <h3 className="font-bold text-sm">Appearance & Theme Mode</h3>
        <p className="text-xs text-slate-400">
          Select between Dark mode and Light mode. Your choice is persisted across browser sessions.
        </p>

        <div className="flex items-center gap-4 pt-2">
          <button
            onClick={() => { if (!isDarkMode) toggleTheme(); }}
            className={`p-4 rounded-2xl border text-xs font-bold flex items-center gap-2 transition-all ${
              isDarkMode
                ? 'bg-[#00BFA5]/15 border-[#00BFA5] text-[#00BFA5] ring-1 ring-[#00BFA5]/30'
                : 'bg-slate-50 dark:bg-[#02191F] border-slate-200 dark:border-white/10 text-slate-400'
            }`}
          >
            <Moon size={16} /> Dark Theme
          </button>

          <button
            onClick={() => { if (isDarkMode) toggleTheme(); }}
            className={`p-4 rounded-2xl border text-xs font-bold flex items-center gap-2 transition-all ${
              !isDarkMode
                ? 'bg-amber-500/15 border-amber-500 text-amber-500 ring-1 ring-amber-500/30'
                : 'bg-slate-50 dark:bg-[#02191F] border-slate-200 dark:border-white/10 text-slate-400'
            }`}
          >
            <Sun size={16} /> Light Theme
          </button>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 shadow-sm space-y-4">
        <h3 className="font-bold text-sm flex items-center gap-2">
          <Bell size={16} className="text-[#FF9E19]" /> Notification Preferences
        </h3>

        <div className="space-y-3 pt-2 text-xs">
          <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-[#02191F]/50 border border-slate-200/50 dark:border-white/5 cursor-pointer">
            <div>
              <div className="font-bold text-slate-800 dark:text-white">Upcoming Interview Reminders</div>
              <div className="text-slate-400">Receive in-app alerts 48 hours prior to scheduled interviews.</div>
            </div>
            <input
              type="checkbox"
              checked={deadlineAlerts}
              onChange={(e) => setDeadlineAlerts(e.target.checked)}
              className="rounded text-[#00BFA5] focus:ring-[#00BFA5]"
            />
          </label>

          <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-[#02191F]/50 border border-slate-200/50 dark:border-white/5 cursor-pointer">
            <div>
              <div className="font-bold text-slate-800 dark:text-white">Daily Streak Reminders</div>
              <div className="text-slate-400">Get notified if you haven't solved a daily challenge by 8:00 PM.</div>
            </div>
            <input
              type="checkbox"
              checked={streakReminders}
              onChange={(e) => setStreakReminders(e.target.checked)}
              className="rounded text-[#00BFA5] focus:ring-[#00BFA5]"
            />
          </label>
        </div>
      </div>

      {/* Academic Project Info Card */}
      <div className="rounded-3xl p-6 sm:p-8 bg-slate-100 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 space-y-2 text-xs text-slate-400">
        <div className="font-bold text-slate-800 dark:text-white text-sm">
          PrepGo Platform — Project Information
        </div>
        <div>Final Year CSE Major Project (Group 165) • Department of Computer Engineering & Applications</div>
        <div>Supervised by: Ms. Ruchi Talwar, Technical Trainer</div>
        <div>Developers: Anshika, Gita Kaushik, Kaushal Kumar Prajapati, Kritika Mishra, Sagar Mishra</div>
      </div>
    </div>
  );
};

export default Settings;
