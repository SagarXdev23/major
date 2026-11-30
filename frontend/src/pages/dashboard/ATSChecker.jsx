import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import {
  Upload,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  BarChart3,
  ListChecks,
  Clock,
  ArrowRight,
  TrendingUp,
  FileCheck,
  ExternalLink
} from 'lucide-react';

const ATSChecker = () => {
  const [activeTab, setActiveTab] = useState('upload'); // 'upload' | 'paste'
  const [resumeText, setResumeText] = useState('');
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await api.get('/ats/history');
      if (res.data.success) {
        setHistory(res.data.history || []);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleAnalyze = async () => {
    if (activeTab === 'upload' && !file && !resumeText) {
      alert('Please upload a resume file or paste your resume text');
      return;
    }

    setAnalyzing(true);
    try {
      const formData = new FormData();
      if (activeTab === 'upload' && file) {
        formData.append('resume', file);
      } else {
        formData.append('resume_text', resumeText);
      }
      formData.append('job_description', jobDescription);

      const res = await api.post('/ats/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (res.data.success) {
        setAnalysisResult(res.data.analysis);
        fetchHistory();
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error evaluating resume. Please check format.');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Banner matching reference image */}
      <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-[#032B2C] via-[#006D63]/80 to-[#02191F] border border-[#00BFA5]/30 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-3 z-10 max-w-xl">
          <span className="px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-bold uppercase tracking-wider">
            ATS Checker
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Check Your Resume's <span className="text-[#FF287A]">ATS Compatibility</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Analyze your resume against job descriptions, get an explainable ATS score, and receive smart suggestions to make it job-ready.
          </p>
        </div>

        {/* Thumbnail Preview */}
        <div className="z-10 shrink-0 hidden md:block w-48 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
          <img src="/resume-ats.jpg" alt="ATS Analysis" className="w-full h-auto object-cover" />
        </div>
      </div>

      {/* Main Analyzer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column (7 cols): Input Panel */}
        <div className="lg:col-span-7 rounded-3xl p-6 bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 shadow-sm space-y-5">
          {/* Tabs: Upload / Paste */}
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-white/10 pb-3">
            <button
              type="button"
              onClick={() => setActiveTab('upload')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
                activeTab === 'upload'
                  ? 'bg-[#00BFA5] text-[#02191F] shadow-sm'
                  : 'text-slate-500 hover:text-white'
              }`}
            >
              <Upload size={15} /> Upload Resume
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('paste')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
                activeTab === 'paste'
                  ? 'bg-[#00BFA5] text-[#02191F] shadow-sm'
                  : 'text-slate-500 hover:text-white'
              }`}
            >
              <FileText size={15} /> Paste Resume Text
            </button>
          </div>

          {/* Drag & Drop Zone */}
          {activeTab === 'upload' ? (
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-3xl p-8 text-center transition-all cursor-pointer ${
                dragActive
                  ? 'border-[#00BFA5] bg-[#00BFA5]/10'
                  : 'border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#02191F]/40 hover:border-[#00BFA5]/50'
              }`}
              onClick={() => document.getElementById('file-upload-input').click()}
            >
              <input
                id="file-upload-input"
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="w-12 h-12 rounded-full bg-teal-500/10 text-[#00BFA5] mx-auto flex items-center justify-center mb-3">
                <Upload size={24} />
              </div>
              <h3 className="text-sm font-bold text-[#17313C] dark:text-white">
                {file ? file.name : 'Drag & drop your resume here or click to browse'}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Supports PDF, DOC, DOCX (Max 5 MB)
              </p>
              {file && (
                <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-semibold">
                  <CheckCircle2 size={13} /> {file.name} ready for scan
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">Paste Full Resume Text</label>
              <textarea
                rows={8}
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste the full text from your resume here (Summary, Education, Experience, Skills, Projects)..."
                className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs leading-relaxed resize-none focus:outline-none focus:ring-1 focus:ring-[#00BFA5]"
              />
            </div>
          )}

          {/* Job Description Optional Match */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                <FileCheck size={14} className="text-[#FF9E19]" /> Match with Job Description (Optional)
              </label>
              <span className="text-[10px] text-slate-400">{jobDescription.length}/2000</span>
            </div>
            <textarea
              rows={4}
              maxLength={2000}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste target job description to compute keyword match and role alignment..."
              className="w-full p-3.5 rounded-2xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs resize-none focus:outline-none"
            />
          </div>

          {/* Gradient Submit Button */}
          <button
            type="button"
            disabled={analyzing}
            onClick={handleAnalyze}
            className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#FF287A] via-[#FF9E19] to-[#FFD21F] text-[#02191F] font-black text-sm shadow-xl hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
          >
            {analyzing ? 'Evaluating Resume Algorithms...' : 'Analyze Resume →'}
          </button>
        </div>

        {/* Right Column (5 cols): ATS Score Output & Insights */}
        <div className="lg:col-span-5 rounded-3xl p-6 bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 shadow-sm space-y-6 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-sm text-[#17313C] dark:text-white mb-4">Your ATS Score</h3>

            {/* Score Ring Display */}
            <div className="flex items-center justify-around p-4 rounded-2xl bg-slate-50 dark:bg-[#02191F]/50 border border-slate-200/50 dark:border-white/5">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-200 dark:text-white/10"
                    strokeWidth="3.8"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-[#00BFA5]"
                    strokeDasharray={`${analysisResult?.score || 87}, 100`}
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute text-center">
                  <span className="text-2xl font-black text-[#17313C] dark:text-white">
                    {analysisResult?.score || 87}%
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold inline-block ${
                    (analysisResult?.score || 87) >= 85
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : (analysisResult?.score || 87) >= 70
                      ? 'bg-amber-500/20 text-amber-400'
                      : 'bg-rose-500/20 text-rose-400'
                  }`}
                >
                  {analysisResult?.rating_label || 'Good Match'}
                </span>
                <p className="text-xs text-slate-400 max-w-[180px] leading-tight">
                  Compatibility rating calculated across key sections and keyword coverage.
                </p>
              </div>
            </div>

            {/* Checklist */}
            <div className="space-y-2.5 pt-4">
              <div className="flex items-center justify-between text-xs font-medium">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-[#00BFA5]" /> Keywords Match
                </span>
                <span className="font-bold text-emerald-400">Passed</span>
              </div>
              <div className="flex items-center justify-between text-xs font-medium">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-[#00BFA5]" /> Format & Structure
                </span>
                <span className="font-bold text-emerald-400">{analysisResult?.formatting_score || 85}%</span>
              </div>
              <div className="flex items-center justify-between text-xs font-medium">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-[#00BFA5]" /> Sections & Content
                </span>
                <span className="font-bold text-emerald-400">Complete</span>
              </div>
            </div>
          </div>

          {/* Actionable Suggestions */}
          <div className="pt-4 border-t border-slate-200 dark:border-white/10 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Sparkles size={14} className="text-[#FF9E19]" /> Smart Improvements:
            </h4>
            <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
              {(analysisResult?.suggestions || [
                'Add quantifiable metric numbers (e.g. "improved speed by 35%")',
                'Include in-demand keywords: Docker, Microservices, System Design',
              ]).map((sug, i) => (
                <div key={i} className="flex items-start gap-1.5">
                  <span className="text-[#FF9E19]">•</span>
                  <span className="leading-snug">{sug}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Analyses History Table matching reference */}
      <div className="rounded-3xl p-6 bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10">
          <h2 className="text-base font-bold text-[#17313C] dark:text-white flex items-center gap-2">
            <Clock size={18} className="text-slate-400" /> Recent Analyses
          </h2>
          <span className="text-xs font-semibold text-slate-400">Your last resume checks and results</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10 text-slate-400">
                <th className="py-2.5 font-bold">Resume Document</th>
                <th className="py-2.5 font-bold">Date Checked</th>
                <th className="py-2.5 font-bold">Score</th>
                <th className="py-2.5 font-bold">ATS Assessment</th>
                <th className="py-2.5 font-bold text-right">Report</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {(history.length > 0 ? history : [
                { filename: 'Software_Resume.pdf', created_at: '2026-11-12', score: 87, rating_label: 'Good Match' },
                { filename: 'Internship_Resume.pdf', created_at: '2026-11-08', score: 78, rating_label: 'Needs Improvement' },
                { filename: 'Placement_Resume.pdf', created_at: '2026-11-02', score: 92, rating_label: 'Excellent Match' },
              ]).map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-white/5">
                  <td className="py-3 flex items-center gap-2 font-bold text-slate-800 dark:text-white">
                    <FileText size={16} className="text-pink-500" /> {item.filename}
                  </td>
                  <td className="py-3 text-slate-400">
                    {new Date(item.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="py-3">
                    <span className="font-extrabold text-[#00BFA5]">{item.score}%</span>
                  </td>
                  <td className="py-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        item.score >= 85
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : item.score >= 70
                          ? 'bg-amber-500/15 text-amber-400'
                          : 'bg-rose-500/15 text-rose-400'
                      }`}
                    >
                      {item.rating_label}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => setAnalysisResult(item)}
                      className="text-xs font-bold text-[#00BFA5] hover:underline inline-flex items-center gap-1"
                    >
                      View Report <ExternalLink size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ATSChecker;
