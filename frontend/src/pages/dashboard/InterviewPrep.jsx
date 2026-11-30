import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import {
  Users,
  Search,
  Bookmark,
  CheckCircle2,
  Lightbulb,
  Save,
  ChevronRight,
  Filter,
  Share2,
  BookOpen
} from 'lucide-react';

const InterviewPrep = () => {
  const [questions, setQuestions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [search, setSearch] = useState('');
  const [filterBookmarked, setFilterBookmarked] = useState(false);
  const [loading, setLoading] = useState(true);

  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [personalNotes, setPersonalNotes] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchQuestions();
  }, [selectedCategory, selectedDifficulty, search, filterBookmarked]);

  const fetchCategories = async () => {
    try {
      const res = await api.get('/interview/categories');
      if (res.data.success) {
        setCategories(res.data.categories || []);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchQuestions = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedCategory !== 'All') params.append('category', selectedCategory);
      if (selectedDifficulty !== 'All') params.append('difficulty', selectedDifficulty);
      if (search) params.append('search', search);
      if (filterBookmarked) params.append('bookmarked', 'true');

      const res = await api.get(`/interview/questions?${params.toString()}`);
      if (res.data.success) {
        setQuestions(res.data.questions || []);
        if (res.data.questions.length > 0 && !selectedQuestion) {
          handleSelectQuestion(res.data.questions[0]);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectQuestion = (q) => {
    setSelectedQuestion(q);
    setPersonalNotes(q.personal_notes || '');
  };

  const handleToggleBookmark = async () => {
    if (!selectedQuestion) return;
    const newStatus = !selectedQuestion.is_bookmarked;
    try {
      await api.post(`/interview/questions/${selectedQuestion._id}/progress`, {
        is_bookmarked: newStatus,
      });

      setSelectedQuestion((prev) => ({ ...prev, is_bookmarked: newStatus }));
      setQuestions((prev) =>
        prev.map((q) => (q._id === selectedQuestion._id ? { ...q, is_bookmarked: newStatus } : q))
      );
    } catch (e) {
      console.error(e);
    }
  };

  const handleToggleCompleted = async () => {
    if (!selectedQuestion) return;
    const newStatus = !selectedQuestion.is_completed;
    try {
      await api.post(`/interview/questions/${selectedQuestion._id}/progress`, {
        is_completed: newStatus,
      });

      setSelectedQuestion((prev) => ({ ...prev, is_completed: newStatus }));
      setQuestions((prev) =>
        prev.map((q) => (q._id === selectedQuestion._id ? { ...q, is_completed: newStatus } : q))
      );
    } catch (e) {
      console.error(e);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedQuestion) return;
    setSavingNotes(true);
    try {
      await api.post(`/interview/questions/${selectedQuestion._id}/progress`, {
        personal_notes: personalNotes,
      });
      setSelectedQuestion((prev) => ({ ...prev, personal_notes: personalNotes }));
    } catch (e) {
      console.error(e);
    } finally {
      setSavingNotes(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-2">
          <Users className="text-[#FF287A]" size={28} /> Interview Preparation Q&A Bank
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Over 150+ curated technical, architectural, and HR questions with model answers, interview tips, and personal notes.
        </p>
      </div>

      {/* Main Grid View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[720px]">
        {/* Left Column (5 cols): Filter & Question List */}
        <div className="lg:col-span-5 rounded-3xl p-5 bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 shadow-sm flex flex-col space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
            <input
              type="text"
              placeholder="Search interview questions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs"
            >
              <option value="All">All Categories</option>
              {categories.map((c) => (
                <option key={c.category} value={c.category}>
                  {c.category} ({c.count})
                </option>
              ))}
            </select>

            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs"
            >
              <option value="All">All Levels</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>

            <button
              onClick={() => setFilterBookmarked(!filterBookmarked)}
              className={`p-1.5 rounded-lg border text-xs flex items-center gap-1 ${
                filterBookmarked
                  ? 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                  : 'bg-slate-50 dark:bg-[#02191F] border-slate-200 dark:border-white/10 text-slate-400'
              }`}
            >
              <Bookmark size={14} className={filterBookmarked ? 'fill-current' : ''} />
            </button>
          </div>

          {/* Question Listing */}
          <div className="flex-1 overflow-y-auto space-y-2 pr-1 divide-y divide-slate-100 dark:divide-white/5">
            {questions.map((q) => {
              const isSelected = selectedQuestion?._id === q._id;

              return (
                <button
                  key={q._id}
                  onClick={() => handleSelectQuestion(q)}
                  className={`w-full text-left p-3 rounded-2xl text-xs flex items-start justify-between gap-3 transition-all ${
                    isSelected
                      ? 'bg-[#FF287A]/10 border border-[#FF287A]/30 text-[#17313C] dark:text-white font-bold'
                      : 'hover:bg-slate-50 dark:hover:bg-white/5 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-pink-500/10 text-pink-400">
                        {q.category}
                      </span>
                      <span className="text-[10px] text-slate-400">{q.difficulty}</span>
                    </div>
                    <p className="line-clamp-2 leading-relaxed">{q.question}</p>
                  </div>

                  <div className="flex items-center gap-1 shrink-0 pt-1">
                    {q.is_completed && <CheckCircle2 size={14} className="text-[#00BFA5]" />}
                    {q.is_bookmarked && <Bookmark size={14} className="text-amber-400 fill-current" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column (7 cols): Question Details, Tips, and Notes */}
        <div className="lg:col-span-7 rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 shadow-sm flex flex-col justify-between space-y-6 overflow-y-auto">
          {selectedQuestion ? (
            <div className="space-y-6">
              {/* Header Info & Actions */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-pink-500/10 text-pink-400">
                      {selectedQuestion.category}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      Level: {selectedQuestion.difficulty}
                    </span>
                  </div>
                  <h2 className="text-xl font-extrabold text-[#17313C] dark:text-white leading-snug">
                    {selectedQuestion.question}
                  </h2>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleToggleBookmark}
                    className={`p-2 rounded-xl border transition-all ${
                      selectedQuestion.is_bookmarked
                        ? 'bg-amber-500/20 border-amber-500/40 text-amber-400'
                        : 'border-slate-200 dark:border-white/10 text-slate-400 hover:text-white'
                    }`}
                    title="Bookmark Question"
                  >
                    <Bookmark size={16} className={selectedQuestion.is_bookmarked ? 'fill-current' : ''} />
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleCompleted}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all ${
                      selectedQuestion.is_completed
                        ? 'bg-teal-500/20 border-teal-500/40 text-[#00BFA5]'
                        : 'border-slate-200 dark:border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    <CheckCircle2 size={15} /> {selectedQuestion.is_completed ? 'Prepared' : 'Mark Completed'}
                  </button>
                </div>
              </div>

              {/* Comprehensive Answer */}
              <div className="space-y-2">
                <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400">Detailed Answer:</h3>
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#02191F] border border-slate-200/50 dark:border-white/5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                  {selectedQuestion.answer}
                </div>
              </div>

              {/* Interview Tips Card */}
              {selectedQuestion.interview_tips && (
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm text-amber-300 space-y-1">
                  <div className="font-bold flex items-center gap-1.5 text-amber-400">
                    <Lightbulb size={16} /> Placement Interview Tip:
                  </div>
                  <p className="leading-relaxed">{selectedQuestion.interview_tips}</p>
                </div>
              )}

              {/* Personal Revision Notes */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <BookOpen size={14} className="text-[#00BFA5]" /> Your Personal Notes & Key Takeaways:
                  </h3>
                  <button
                    onClick={handleSaveNotes}
                    disabled={savingNotes}
                    className="text-xs font-bold text-[#00BFA5] hover:underline flex items-center gap-1"
                  >
                    <Save size={13} /> {savingNotes ? 'Saving...' : 'Save Notes'}
                  </button>
                </div>
                <textarea
                  value={personalNotes}
                  onChange={(e) => setPersonalNotes(e.target.value)}
                  placeholder="Jot down notes or your tailored response for this question..."
                  className="w-full p-3 rounded-2xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs text-slate-700 dark:text-slate-200 resize-none focus:outline-none focus:ring-1 focus:ring-[#00BFA5]"
                  rows={4}
                />
              </div>
            </div>
          ) : (
            <div className="m-auto text-center text-sm text-slate-400">
              Select an interview question from the left bank to review details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InterviewPrep;
