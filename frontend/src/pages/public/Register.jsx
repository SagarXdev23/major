import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Logo from '../../components/common/Logo';
import ThemeToggle from '../../components/common/ThemeToggle';
import { User, Mail, Lock, Eye, EyeOff, GraduationCap, Building } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    college: 'Department of Computer Engineering & Applications',
    branch: 'B.Tech Computer Science & Engineering',
    year: 'Final Year',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match. Please re-enter.');
    }
    if (formData.password.length < 6) {
      return setError('Password must be at least 6 characters long.');
    }

    setLoading(true);

    try {
      const res = await register(formData);
      if (res.success) {
        navigate('/dashboard');
      } else {
        setError(res.message || 'Registration failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error occurred during registration');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#02191F] text-[#17313C] dark:text-white flex flex-col justify-between p-4 sm:p-6 lg:p-8 transition-colors duration-200">
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between pb-6">
        <Logo size="default" />
        <ThemeToggle />
      </div>

      <div className="max-w-xl w-full mx-auto my-auto py-8">
        <div className="rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 shadow-2xl space-y-6">
          <div className="text-center space-y-1">
            <h2 className="text-2xl font-extrabold tracking-tight">
              Create Your <span className="text-[#17313C] dark:text-white">Prep</span><span className="text-[#FF287A]">Go</span> Account
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Join students preparing for placements with integrated practice modules
            </p>
          </div>

          <div className="flex rounded-full bg-slate-100 dark:bg-[#02191F] p-1 border border-slate-200 dark:border-white/10">
            <Link
              to="/login"
              className="flex-1 py-2 text-xs sm:text-sm font-semibold text-center text-slate-600 dark:text-slate-400 hover:text-[#00BFA5] transition-all"
            >
              Login
            </Link>
            <button
              type="button"
              className="flex-1 py-2 text-xs sm:text-sm font-bold rounded-full bg-[#00BFA5] text-[#02191F] shadow-sm transition-all"
            >
              Sign Up
            </button>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs text-center font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Full Name</label>
              <div className="relative flex items-center">
                <div className="absolute left-3.5 text-slate-400"><User size={16} /></div>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Kaushal Kumar Prajapati"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#02191F] text-sm text-[#17313C] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00BFA5]/50 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Email Address</label>
              <div className="relative flex items-center">
                <div className="absolute left-3.5 text-slate-400"><Mail size={16} /></div>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. student@college.edu"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#02191F] text-sm text-[#17313C] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00BFA5]/50 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Password</label>
                <div className="relative flex items-center">
                  <div className="absolute left-3.5 text-slate-400"><Lock size={16} /></div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Min 6 characters"
                    className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#02191F] text-sm text-[#17313C] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00BFA5]/50 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 text-slate-400"
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Confirm Password</label>
                <div className="relative flex items-center">
                  <div className="absolute left-3.5 text-slate-400"><Lock size={16} /></div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Repeat password"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#02191F] text-sm text-[#17313C] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00BFA5]/50 transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Branch / Specialization</label>
                <input
                  type="text"
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#02191F] text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Graduation Year</label>
                <input
                  type="text"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#02191F] text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-full bg-gradient-to-r from-[#FF287A] via-[#FF9E19] to-[#FFD21F] text-[#02191F] font-bold text-sm shadow-lg hover:scale-[1.01] transition-all"
            >
              {loading ? 'Creating Account...' : 'Register for PrepGo →'}
            </button>
          </form>

          <p className="text-center text-xs text-slate-500 dark:text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-[#00BFA5] hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>

      <div className="max-w-7xl w-full mx-auto text-center pt-8 text-xs text-slate-400">
        PrepGo • Final Year CSE Major Project (Group 165)
      </div>
    </div>
  );
};

export default Register;
