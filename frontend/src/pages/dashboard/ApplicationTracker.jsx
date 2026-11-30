import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import {
  Briefcase,
  Plus,
  Search,
  Filter,
  Calendar,
  DollarSign,
  MapPin,
  ExternalLink,
  Edit2,
  Trash2,
  LayoutList,
  Columns,
  CheckCircle2,
  Clock,
  ArrowRight
} from 'lucide-react';

const STAGES = [
  'Applied',
  'Online Assessment',
  'Aptitude',
  'Coding Test',
  'Technical Interview',
  'HR Interview',
  'Offer',
  'Rejected',
];

const ApplicationTracker = () => {
  const [applications, setApplications] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'kanban'
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState('All');

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingApp, setEditingApp] = useState(null);
  const [formData, setFormData] = useState({
    company_name: '',
    role: '',
    job_type: 'Full-time',
    job_location: 'Bangalore / Remote',
    salary_package: '8 - 12 LPA',
    stage: 'Applied',
    next_action: 'Prepare for Online Assessment',
    deadline: '',
    notes: '',
  });

  useEffect(() => {
    fetchData();
  }, [search, stageFilter]);

  const fetchData = async () => {
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (stageFilter !== 'All') params.append('stage', stageFilter);

      const [appRes, anaRes] = await Promise.all([
        api.get(`/applications?${params.toString()}`),
        api.get('/applications/analytics'),
      ]);

      if (appRes.data.success) {
        setApplications(appRes.data.applications || []);
      }
      if (anaRes.data.success) {
        setAnalytics(anaRes.data.analytics);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setEditingApp(null);
    setFormData({
      company_name: '',
      role: '',
      job_type: 'Full-time',
      job_location: 'Bangalore / Remote',
      salary_package: '8 - 12 LPA',
      stage: 'Applied',
      next_action: 'Wait for assessment update',
      deadline: '',
      notes: '',
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (app) => {
    setEditingApp(app);
    setFormData({
      company_name: app.company_name,
      role: app.role,
      job_type: app.job_type || 'Full-time',
      job_location: app.job_location || '',
      salary_package: app.salary_package || '',
      stage: app.stage || 'Applied',
      next_action: app.next_action || '',
      deadline: app.deadline ? app.deadline.split('T')[0] : '',
      notes: app.notes || '',
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingApp) {
        await api.put(`/applications/${editingApp._id}`, formData);
      } else {
        await api.post('/applications', formData);
      }
      setModalOpen(false);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving application');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this tracked application?')) return;
    try {
      await api.delete(`/applications/${id}`);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleStageChange = async (id, newStage) => {
    try {
      await api.put(`/applications/${id}`, { stage: newStage });
      fetchData();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-2">
            <Briefcase className="text-[#00BFA5]" size={28} /> Placement Application Tracker
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Track all campus and off-campus placements, recruitment rounds, and next actions in one centralized pipeline.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 rounded-full bg-[#00BFA5] hover:bg-[#14D4B5] text-[#02191F] font-bold text-xs sm:text-sm shadow-md hover:scale-105 transition-all flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus size={16} /> Track New Job
        </button>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-4 rounded-2xl bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 text-center">
          <div className="text-2xl font-extrabold text-[#17313C] dark:text-white">{analytics?.total || applications.length}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Total Tracked</div>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 text-center">
          <div className="text-2xl font-extrabold text-blue-400">{analytics?.applied || 1}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Applied</div>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 text-center">
          <div className="text-2xl font-extrabold text-amber-400">{analytics?.onlineAssessment || 1}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Assessments</div>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 text-center">
          <div className="text-2xl font-extrabold text-pink-400">{analytics?.interview || 1}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Interviews</div>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 text-center">
          <div className="text-2xl font-extrabold text-emerald-400">{analytics?.offers || 0}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Offers</div>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 text-center">
          <div className="text-2xl font-extrabold text-rose-400">{analytics?.rejected || 1}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Archived</div>
        </div>
      </div>

      {/* Filter and View Mode Switcher */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 rounded-2xl bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
            <input
              type="text"
              placeholder="Search company or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs focus:outline-none"
            />
          </div>

          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs"
          >
            <option value="All">All Stages</option>
            {STAGES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* View Switcher: List / Kanban */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 self-end sm:self-auto">
          <button
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
              viewMode === 'list'
                ? 'bg-white dark:bg-[#032B2C] text-[#00BFA5] shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <LayoutList size={14} /> List View
          </button>
          <button
            onClick={() => setViewMode('kanban')}
            className={`p-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
              viewMode === 'kanban'
                ? 'bg-white dark:bg-[#032B2C] text-[#00BFA5] shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Columns size={14} /> Kanban Board
          </button>
        </div>
      </div>

      {/* Main View: List View matching project ER Diagram & System Screenshot */}
      {viewMode === 'list' ? (
        <div className="rounded-3xl p-6 bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 shadow-sm overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10 text-slate-400">
                <th className="py-3 font-bold">Company</th>
                <th className="py-3 font-bold">Role</th>
                <th className="py-3 font-bold">Date Applied</th>
                <th className="py-3 font-bold">Stage</th>
                <th className="py-3 font-bold">Next Action</th>
                <th className="py-3 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {applications.map((app) => (
                <tr key={app._id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                  <td className="py-3.5 font-bold text-slate-800 dark:text-white flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-teal-500/10 text-[#00BFA5] flex items-center justify-center font-bold text-xs">
                      {app.company_name.charAt(0)}
                    </div>
                    <span>{app.company_name}</span>
                  </td>
                  <td className="py-3.5 font-semibold text-slate-600 dark:text-slate-300">
                    {app.role}
                  </td>
                  <td className="py-3.5 text-slate-400">
                    {new Date(app.application_date).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="py-3.5">
                    <select
                      value={app.stage}
                      onChange={(e) => handleStageChange(app._id, e.target.value)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold border focus:outline-none cursor-pointer ${
                        app.stage === 'Offer'
                          ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                          : app.stage === 'Technical Interview' || app.stage === 'HR Interview'
                          ? 'bg-purple-500/15 border-purple-500/30 text-purple-400'
                          : app.stage === 'Online Assessment' || app.stage === 'Aptitude'
                          ? 'bg-amber-500/15 border-amber-500/30 text-amber-400'
                          : app.stage === 'Rejected'
                          ? 'bg-rose-500/15 border-rose-500/30 text-rose-400'
                          : 'bg-teal-500/15 border-teal-500/30 text-[#00BFA5]'
                      }`}
                    >
                      {STAGES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3.5 text-slate-500 dark:text-slate-300 font-medium">
                    {app.next_action}
                  </td>
                  <td className="py-3.5 text-right space-x-1.5">
                    <button
                      onClick={() => handleOpenEdit(app)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-100 dark:hover:bg-white/10"
                    >
                      <Edit2 size={13} />
                    </button>
                    <button
                      onClick={() => handleDelete(app._id)}
                      className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10"
                    >
                      <Trash2 size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        /* Kanban View */
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 overflow-x-auto pb-4">
          {['Applied', 'Online Assessment', 'Technical Interview', 'Offer'].map((colStage) => {
            const stageApps = applications.filter((a) => a.stage === colStage);
            return (
              <div
                key={colStage}
                className="rounded-3xl p-4 bg-slate-100 dark:bg-[#032B2C]/50 border border-slate-200 dark:border-white/10 space-y-3"
              >
                <div className="flex items-center justify-between font-bold text-xs px-1">
                  <span>{colStage}</span>
                  <span className="w-5 h-5 rounded-full bg-slate-200 dark:bg-white/10 text-[10px] flex items-center justify-center font-mono">
                    {stageApps.length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {stageApps.map((a) => (
                    <div
                      key={a._id}
                      className="p-3.5 rounded-2xl bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 shadow-sm space-y-2"
                    >
                      <div className="flex items-start justify-between">
                        <span className="font-extrabold text-xs text-slate-900 dark:text-white">
                          {a.company_name}
                        </span>
                        <button onClick={() => handleOpenEdit(a)} className="text-slate-400 hover:text-white">
                          <Edit2 size={12} />
                        </button>
                      </div>
                      <p className="text-[11px] text-slate-500">{a.role}</p>
                      <div className="pt-1 text-[10px] text-teal-400 font-semibold truncate">
                        Next: {a.next_action}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 p-6 space-y-4 shadow-2xl animate-fade-in">
            <h3 className="font-bold text-base">
              {editingApp ? 'Edit Job Application' : 'Track New Application'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Company Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.company_name}
                    onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Job Role *</label>
                  <input
                    type="text"
                    required
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Stage</label>
                  <select
                    value={formData.stage}
                    onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10"
                  >
                    {STAGES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Salary / Package</label>
                  <input
                    type="text"
                    value={formData.salary_package}
                    onChange={(e) => setFormData({ ...formData, salary_package: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Next Action</label>
                <input
                  type="text"
                  value={formData.next_action}
                  onChange={(e) => setFormData({ ...formData, next_action: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Notes & Preparation Details</label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-slate-200 dark:border-white/10 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#00BFA5] text-[#02191F] font-extrabold shadow-sm"
                >
                  Save Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicationTracker;
