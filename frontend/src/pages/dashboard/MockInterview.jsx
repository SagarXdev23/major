import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import {
  Video,
  Play,
  CheckCircle2,
  Mic,
  MicOff,
  Clock,
  Sparkles,
  Award,
  ChevronRight,
  TrendingUp,
  AlertCircle,
  RotateCcw
} from 'lucide-react';

const MockInterview = () => {
  const [sessions, setSessions] = useState([]);
  const [currentSession, setCurrentSession] = useState(null);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Setup Form
  const [type, setType] = useState('Technical');
  const [difficulty, setDifficulty] = useState('Medium');
  const [topics, setTopics] = useState('DSA, Operating Systems, DBMS');

  useEffect(() => {
    fetchPastSessions();
  }, []);

  const fetchPastSessions = async () => {
    try {
      const res = await api.get('/mock-interviews');
      if (res.data.success) {
        setSessions(res.data.sessions || []);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleStartSession = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post('/mock-interviews', {
        type,
        difficulty,
        topics: topics.split(',').map((t) => t.trim()),
      });

      if (res.data.success) {
        setCurrentSession(res.data.session);
        setActiveQuestionIndex(0);
        setAnswers(new Array(res.data.session.questions.length).fill(''));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (val) => {
    const updated = [...answers];
    updated[activeQuestionIndex] = val;
    setAnswers(updated);
  };

  const handleSubmitSession = async () => {
    if (!currentSession) return;
    setSubmitting(true);

    try {
      const res = await api.post(`/mock-interviews/${currentSession._id}/submit`, {
        answers,
      });

      if (res.data.success) {
        setCurrentSession(res.data.session);
        fetchPastSessions();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-2">
          <Video className="text-pink-500" size={28} /> Simulated Mock Interviews
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Practice Technical, HR, and System Design interview rounds with structured scoring and feedback.
        </p>
      </div>

      {!currentSession ? (
        /* Setup Screen & Past Sessions */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Start New Mock (7 cols) */}
          <div className="lg:col-span-7 rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 shadow-sm space-y-6">
            <h2 className="text-lg font-bold">Configure Simulated Interview</h2>

            <form onSubmit={handleStartSession} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-400">Interview Track</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['Technical', 'HR', 'Behavioural', 'System Design'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setType(t)}
                      className={`p-3 rounded-2xl border font-bold text-center transition-all ${
                        type === t
                          ? 'bg-[#00BFA5]/15 border-[#00BFA5] text-[#00BFA5]'
                          : 'bg-slate-50 dark:bg-[#02191F] border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-400">Difficulty Level</label>
                <div className="flex gap-2">
                  {['Easy', 'Medium', 'Hard'].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDifficulty(d)}
                      className={`px-4 py-2 rounded-xl border font-bold transition-all ${
                        difficulty === d
                          ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                          : 'bg-slate-50 dark:bg-[#02191F] border-slate-200 dark:border-white/10 text-slate-400'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-400">Preparation Topics (Comma separated)</label>
                <input
                  type="text"
                  value={topics}
                  onChange={(e) => setTopics(e.target.value)}
                  placeholder="e.g. DSA, Operating Systems, Computer Networks"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#FF287A] via-[#FF9E19] to-[#FFD21F] text-[#02191F] font-black text-sm shadow-xl hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
              >
                {loading ? 'Generating Scenario...' : 'Start Mock Interview →'}
              </button>
            </form>
          </div>

          {/* Right: Past Mock Sessions (5 cols) */}
          <div className="lg:col-span-5 rounded-3xl p-6 bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 shadow-sm space-y-4">
            <h3 className="font-bold text-sm">Past Interview Simulations</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {sessions.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-400">
                  No previous mock interviews. Start one above to test your skills!
                </div>
              ) : (
                sessions.map((s) => (
                  <div
                    key={s._id}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#02191F]/50 border border-slate-200/50 dark:border-white/5 space-y-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#17313C] dark:text-white">{s.type} Interview</span>
                      <span className="font-black text-[#00BFA5]">{s.total_score}% Score</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-400 text-[11px]">
                      <span>{s.difficulty} Difficulty</span>
                      <span>{new Date(s.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      ) : currentSession.status === 'completed' ? (
        /* Results & Feedback View */
        <div className="rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 shadow-2xl space-y-6 animate-fade-in">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-full bg-teal-500/20 text-[#00BFA5] mx-auto flex items-center justify-center">
              <Award size={36} />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#17313C] dark:text-white">
              Mock Interview Evaluation Report
            </h2>
            <div className="text-3xl font-black text-[#00BFA5]">
              Overall Score: {currentSession.total_score}%
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#02191F] border border-slate-200/50 dark:border-white/5 space-y-1">
              <div className="font-bold text-xs text-[#00BFA5]">Communication Quality</div>
              <p className="text-xs text-slate-300 leading-relaxed">{currentSession.feedback?.communication}</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#02191F] border border-slate-200/50 dark:border-white/5 space-y-1">
              <div className="font-bold text-xs text-[#FF9E19]">Technical Accuracy</div>
              <p className="text-xs text-slate-300 leading-relaxed">{currentSession.feedback?.technical_accuracy}</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#02191F] border border-slate-200/50 dark:border-white/5 space-y-1">
              <div className="font-bold text-xs text-pink-400">Delivery & Confidence</div>
              <p className="text-xs text-slate-300 leading-relaxed">{currentSession.feedback?.confidence}</p>
            </div>
          </div>

          {/* Actionable recommendations */}
          <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-xs space-y-1 text-teal-300">
            <div className="font-bold text-teal-400">Recommended Next Steps:</div>
            {currentSession.feedback?.recommendations?.map((rec, i) => (
              <p key={i}>• {rec}</p>
            ))}
          </div>

          <div className="text-center pt-2">
            <button
              onClick={() => setCurrentSession(null)}
              className="px-6 py-2.5 rounded-full bg-[#00BFA5] text-[#02191F] font-bold text-xs sm:text-sm"
            >
              Start Another Mock Session
            </button>
          </div>
        </div>
      ) : (
        /* Active Interview In-Progress */
        <div className="rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 shadow-xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10 text-xs font-semibold">
            <span className="text-[#00BFA5]">
              Question {activeQuestionIndex + 1} of {currentSession.questions.length}
            </span>
            <span className="text-slate-400">{currentSession.type} Track</span>
          </div>

          {/* Question Text */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#02191F] border border-slate-200/50 dark:border-white/5">
            <h3 className="text-base sm:text-lg font-bold text-[#17313C] dark:text-white leading-relaxed">
              "{currentSession.questions[activeQuestionIndex]?.question}"
            </h3>
          </div>

          {/* Candidate Answer Box */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400">
              Your Spoken / Written Response (articulate technical approach & trade-offs):
            </label>
            <textarea
              rows={8}
              value={answers[activeQuestionIndex] || ''}
              onChange={(e) => handleAnswerChange(e.target.value)}
              placeholder="Structure your answer with definition, key concepts, trade-offs, and examples..."
              className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs text-slate-800 dark:text-white leading-relaxed resize-none focus:outline-none focus:ring-1 focus:ring-[#00BFA5]"
            />
          </div>

          {/* Navigation & Submit */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-white/10">
            <button
              type="button"
              disabled={activeQuestionIndex === 0}
              onClick={() => setActiveQuestionIndex((prev) => prev - 1)}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold disabled:opacity-30"
            >
              Previous
            </button>

            {activeQuestionIndex < currentSession.questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setActiveQuestionIndex((prev) => prev + 1)}
                className="px-5 py-2 rounded-xl bg-[#00BFA5] text-[#02191F] font-bold text-xs"
              >
                Next Question →
              </button>
            ) : (
              <button
                type="button"
                disabled={submitting}
                onClick={handleSubmitSession}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FF287A] via-[#FF9E19] to-[#FFD21F] text-[#02191F] font-extrabold text-xs shadow-md"
              >
                {submitting ? 'Evaluating...' : 'Complete & Evaluate Interview'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MockInterview;
