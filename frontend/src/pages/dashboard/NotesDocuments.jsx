import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import {
  BookOpen,
  Plus,
  Search,
  Pin,
  Trash2,
  Edit2,
  Tag,
  FileText,
  Save,
  CheckCircle2
} from 'lucide-react';

const CATEGORIES = ['All', 'DSA', 'SQL', 'Aptitude', 'DBMS', 'OS', 'CN', 'Interview', 'Company Prep', 'Resume', 'General'];

const NotesDocuments = () => {
  const [notes, setNotes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [activeNote, setActiveNote] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('DSA');
  const [type, setType] = useState('note');
  const [content, setContent] = useState('');
  const [isPinned, setIsPinned] = useState(false);

  useEffect(() => {
    fetchNotes();
  }, [selectedCategory, search]);

  const fetchNotes = async () => {
    try {
      const params = new URLSearchParams();
      if (selectedCategory !== 'All') params.append('category', selectedCategory);
      if (search) params.append('search', search);

      const res = await api.get(`/notes?${params.toString()}`);
      if (res.data.success) {
        setNotes(res.data.notes || []);
        if (res.data.notes.length > 0 && !activeNote) {
          handleSelectNote(res.data.notes[0]);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectNote = (note) => {
    setActiveNote(note);
    setTitle(note.title);
    setCategory(note.category);
    setType(note.type);
    setContent(note.content);
    setIsPinned(note.is_pinned);
    setIsEditing(false);
  };

  const handleStartNewNote = () => {
    setActiveNote(null);
    setTitle('New Placement Revision Note');
    setCategory(selectedCategory !== 'All' ? selectedCategory : 'DSA');
    setType('note');
    setContent('');
    setIsPinned(false);
    setIsEditing(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (activeNote) {
        const res = await api.put(`/notes/${activeNote._id}`, {
          title,
          category,
          type,
          content,
          is_pinned: isPinned,
        });
        if (res.data.success) {
          fetchNotes();
          setIsEditing(false);
        }
      } else {
        const res = await api.post('/notes', {
          title,
          category,
          type,
          content,
          is_pinned: isPinned,
        });
        if (res.data.success) {
          fetchNotes();
          setActiveNote(res.data.note);
          setIsEditing(false);
        }
      }
    } catch (err) {
      alert('Error saving note');
    }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Delete this note?')) return;
    try {
      await api.delete(`/notes/${id}`);
      fetchNotes();
      setActiveNote(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleTogglePin = async (note, e) => {
    e.stopPropagation();
    try {
      await api.put(`/notes/${note._id}`, { is_pinned: !note.is_pinned });
      fetchNotes();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-2">
            <BookOpen className="text-[#00BFA5]" size={28} /> Notes & Documents Manager
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Maintain quick revision notes, algorithm cheat sheets, and technical formulas for placement preparation.
          </p>
        </div>

        <button
          onClick={handleStartNewNote}
          className="px-5 py-2.5 rounded-full bg-[#00BFA5] hover:bg-[#14D4B5] text-[#02191F] font-bold text-xs sm:text-sm shadow-md hover:scale-105 transition-all flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus size={16} /> Create Note
        </button>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-[#00BFA5] text-[#02191F]'
                : 'bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 text-slate-500 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main Grid View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[680px]">
        {/* Left Column (4 cols): Notes List */}
        <div className="lg:col-span-4 rounded-3xl p-5 bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 shadow-sm flex flex-col space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
            <input
              type="text"
              placeholder="Search notes content..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs focus:outline-none"
            />
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {notes.map((n) => {
              const isSelected = activeNote?._id === n._id;
              return (
                <div
                  key={n._id}
                  onClick={() => handleSelectNote(n)}
                  className={`p-3.5 rounded-2xl border text-xs cursor-pointer transition-all space-y-1.5 ${
                    isSelected
                      ? 'bg-[#00BFA5]/15 border-[#00BFA5] text-[#00BFA5] shadow-sm'
                      : 'hover:bg-slate-50 dark:hover:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-500/10 text-teal-400">
                      {n.category}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={(e) => handleTogglePin(n, e)}
                        className={`p-1 hover:text-amber-400 ${n.is_pinned ? 'text-amber-400' : 'text-slate-400'}`}
                      >
                        <Pin size={12} className={n.is_pinned ? 'fill-current' : ''} />
                      </button>
                      <button
                        onClick={(e) => handleDelete(n._id, e)}
                        className="p-1 text-slate-400 hover:text-rose-400"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white line-clamp-1">{n.title}</h4>
                  <p className="line-clamp-2 text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                    {n.content}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column (8 cols): Note Editor / Reader */}
        <div className="lg:col-span-8 rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 shadow-sm flex flex-col justify-between space-y-4">
          <form onSubmit={handleSave} className="flex-1 flex flex-col space-y-4">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-4">
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Note Title"
                className="text-xl sm:text-2xl font-black bg-transparent text-[#17313C] dark:text-white focus:outline-none w-full"
              />

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#00BFA5] text-[#02191F] font-bold text-xs flex items-center gap-1.5 shadow-sm"
                >
                  <Save size={14} /> Save Note
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5 text-slate-400">
                <Tag size={13} /> Category:
              </div>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="px-2.5 py-1 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs font-bold"
              >
                {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>

              <label className="flex items-center gap-1.5 cursor-pointer text-slate-400 ml-4">
                <input
                  type="checkbox"
                  checked={isPinned}
                  onChange={(e) => setIsPinned(e.target.checked)}
                  className="rounded text-[#00BFA5]"
                />
                Pin to top
              </label>
            </div>

            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your revision notes, formulas, pointers, or cheat sheet details here (Markdown supported)..."
              className="flex-1 w-full p-4 rounded-2xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed resize-none focus:outline-none focus:ring-1 focus:ring-[#00BFA5]"
              style={{ minHeight: '380px' }}
            />
          </form>
        </div>
      </div>
    </div>
  );
};

export default NotesDocuments;
