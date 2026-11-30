import React, { useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import {
  User,
  Mail,
  GraduationCap,
  Building,
  MapPin,
  Lock,
  Save,
  CheckCircle2,
  Shield,
  Tag
} from 'lucide-react';

const Profile = () => {
  const { user, updateUser } = useAuth();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    college: user?.college || 'Department of Computer Engineering & Applications',
    branch: user?.branch || 'Computer Science & Engineering',
    year: user?.year || 'Final Year (2026-27)',
    location: user?.location || 'New Delhi / Bangalore, India',
    bio: user?.bio || 'Aspiring Software Engineer preparing for campus placements.',
    skills: user?.skills ? user.skills.join(', ') : 'Java, C++, Python, React, Node.js, SQL, MongoDB',
  });

  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
  });

  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState('');
  const [savingPass, setSavingPass] = useState(false);
  const [passMsg, setPassMsg] = useState({ type: '', text: '' });

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg('');

    try {
      const skillsArray = formData.skills.split(',').map((s) => s.trim()).filter(Boolean);
      const res = await api.put('/profile', {
        ...formData,
        skills: skillsArray,
      });

      if (res.data.success) {
        updateUser(res.data.profile);
        setProfileMsg('Profile updated successfully!');
      }
    } catch (err) {
      setProfileMsg('Failed to update profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!passwords.currentPassword || !passwords.newPassword) return;
    setSavingPass(true);
    setPassMsg({ type: '', text: '' });

    try {
      const res = await api.put('/profile/password', passwords);
      if (res.data.success) {
        setPassMsg({ type: 'success', text: 'Password successfully changed!' });
        setPasswords({ currentPassword: '', newPassword: '' });
      }
    } catch (err) {
      setPassMsg({ type: 'error', text: err.response?.data?.message || 'Error updating password' });
    } finally {
      setSavingPass(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-2">
          <User className="text-[#00BFA5]" size={28} /> Personal Placement Profile
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Manage your personal academic details, technical skills, and career preferences.
        </p>
      </div>

      {/* Main Profile Details Form */}
      <div className="rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 shadow-sm space-y-6">
        <div className="flex items-center gap-4 pb-4 border-b border-slate-200 dark:border-white/10">
          <div className="w-16 h-16 rounded-2xl bg-[#00BFA5] text-[#02191F] font-black text-2xl flex items-center justify-center shadow-md">
            {formData.name.charAt(0) || 'K'}
          </div>
          <div>
            <h2 className="text-xl font-bold">{formData.name}</h2>
            <p className="text-xs text-slate-400">{user?.email}</p>
          </div>
        </div>

        {profileMsg && (
          <div className="p-3 rounded-xl bg-teal-500/10 border border-teal-500/20 text-[#00BFA5] text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 size={15} /> {profileMsg}
          </div>
        )}

        <form onSubmit={handleProfileSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-400">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-slate-400">College / University</label>
              <input
                type="text"
                value={formData.college}
                onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-400">Department / Branch</label>
              <input
                type="text"
                value={formData.branch}
                onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-slate-400">Graduation Standing</label>
              <input
                type="text"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-slate-400">Location</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-400">Core Technical Skills (Comma separated)</label>
            <input
              type="text"
              value={formData.skills}
              onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-400">Professional Bio</label>
            <textarea
              rows={3}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full p-3.5 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 resize-none leading-relaxed"
            />
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={savingProfile}
              className="px-6 py-2.5 rounded-full bg-[#00BFA5] text-[#02191F] font-bold shadow-md hover:scale-105 transition-all flex items-center gap-1.5"
            >
              <Save size={15} /> {savingProfile ? 'Saving...' : 'Save Profile Changes'}
            </button>
          </div>
        </form>
      </div>

      {/* Change Password Card */}
      <div className="rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 shadow-sm space-y-4">
        <h3 className="font-bold text-sm flex items-center gap-2">
          <Shield size={16} className="text-amber-400" /> Security & Password Management
        </h3>

        {passMsg.text && (
          <div
            className={`p-3 rounded-xl text-xs font-semibold ${
              passMsg.type === 'success'
                ? 'bg-teal-500/10 border border-teal-500/20 text-[#00BFA5]'
                : 'bg-rose-500/10 border border-rose-500/20 text-rose-400'
            }`}
          >
            {passMsg.text}
          </div>
        )}

        <form onSubmit={handlePasswordSubmit} className="space-y-3 text-xs max-w-md">
          <div className="space-y-1">
            <label className="font-semibold text-slate-400">Current Password</label>
            <input
              type="password"
              required
              value={passwords.currentPassword}
              onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-400">New Password</label>
            <input
              type="password"
              required
              value={passwords.newPassword}
              onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10"
            />
          </div>

          <button
            type="submit"
            disabled={savingPass}
            className="px-5 py-2 rounded-full border border-slate-200 dark:border-white/10 hover:border-[#00BFA5] font-bold"
          >
            {savingPass ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
