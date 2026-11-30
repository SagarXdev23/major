import React, { useState, useEffect, useRef } from "react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import {
  FileText,
  Plus,
  Download,
  Trash2,
  Copy,
  Edit3,
  Check,
  Eye,
  Sparkles,
  Printer,
  ChevronRight,
  Code,
} from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const templates = [
  {
    id: "classic",
    name: "Classic",
    desc: "Traditional single-column serif layout for campus placements.",
  },
  {
    id: "modern",
    name: "Modern",
    desc: "Bold teal banner header with skill pills.",
  },
  {
    id: "professional",
    name: "Professional",
    desc: "Two-column corporate layout — navy sidebar with contact & skills.",
  },
  {
    id: "minimal",
    name: "Minimal",
    desc: "Airy single-column layout with generous white space.",
  },
  {
    id: "academic",
    name: "Academic",
    desc: "Serif CV layout for research & coursework.",
  },
  {
    id: "developer",
    name: "Developer",
    desc: "Dark terminal header with mono type & code-style badges.",
  },
];

// Each template is a REAL layout, not a colour swap: Classic/Academic are
// traditional serif single-column CVs, Modern has a banner header, Minimal
// is airy typographic, Developer is terminal-styled, and Professional is a
// two-column corporate layout with a navy sidebar (contact, skills and
// certifications live in the rail; the career story lives in the main column).
const templateStyles = {
  classic: {
    layout: "single",
    preview: "bg-white text-slate-900 font-serif",
    headerWrap: "border-b-2 border-slate-900 pb-4 text-center space-y-1.5",
    name: "text-[26px] leading-tight font-bold tracking-wide text-slate-900",
    contact: "text-slate-600",
    contactAccent: "text-slate-800",
    sectionTitle:
      "font-bold text-[13px] uppercase tracking-[0.15em] text-slate-900 border-b-2 border-slate-900 pb-1",
    body: "text-slate-700",
    skillBadge: null,
  },
  modern: {
    layout: "single",
    preview: "bg-white text-slate-900 font-sans",
    headerWrap: "bg-[#006D63] text-white -m-10 mb-7 p-8 text-left space-y-1.5",
    name: "text-[28px] leading-tight font-extrabold tracking-tight text-white",
    contact: "text-teal-100",
    contactAccent: "text-teal-100",
    sectionTitle:
      "font-bold text-[13px] uppercase tracking-[0.12em] text-[#006D63] border-b-2 border-[#00BFA5] pb-1",
    body: "text-slate-700",
    skillBadge:
      "inline-block px-2 py-0.5 rounded-full bg-[#00BFA5]/15 text-[#006D63] font-semibold mr-1 mb-1",
  },
  professional: {
    layout: "sidebar",
    preview: "bg-white text-slate-900 font-sans",
    headerWrap: "border-b-2 border-[#16324f] pb-4 text-left space-y-1",
    name: "text-[28px] leading-tight font-extrabold tracking-tight text-[#16324f]",
    contact: "text-slate-600",
    contactAccent: "text-[#16324f]",
    sectionTitle:
      "font-extrabold text-[13px] uppercase tracking-[0.12em] text-[#16324f] border-b-2 border-[#16324f]/25 pb-1",
    body: "text-slate-700",
    skillBadge: null,
    sidebar: "bg-[#16324f] text-white",
    sidebarTitle:
      "font-bold text-[11px] uppercase tracking-[0.18em] text-white border-b border-white/30 pb-1",
    sidebarText: "text-white/90",
    sidebarMuted: "text-white/60",
    sidebarSkill:
      "inline-block px-2 py-0.5 rounded bg-white/10 text-white text-[10px] font-medium mr-1 mb-1",
    sidebarLabel:
      "text-[9px] font-bold uppercase tracking-[0.18em] text-white/50",
  },
  minimal: {
    layout: "single",
    preview: "bg-white text-slate-800 font-sans",
    headerWrap: "pb-7 text-left border-b border-slate-200 space-y-2",
    name: "text-[30px] leading-tight font-extralight tracking-wide text-slate-900",
    contact: "text-slate-500",
    contactAccent: "text-slate-500",
    sectionTitle:
      "font-semibold text-[11px] uppercase tracking-[0.25em] text-slate-400 border-b border-slate-200 pb-1.5",
    body: "text-slate-600",
    skillBadge: null,
  },
  academic: {
    layout: "single",
    preview: "bg-white text-slate-900 font-serif",
    headerWrap: "border-b border-slate-900 pb-4 text-center space-y-1.5",
    name: "text-2xl leading-tight font-bold text-slate-900",
    contact: "text-slate-600",
    contactAccent: "text-slate-900",
    sectionTitle:
      "font-bold text-sm uppercase tracking-wide text-slate-900 border-b border-slate-900 pb-1",
    body: "text-slate-700",
    skillBadge: null,
  },
  developer: {
    layout: "single",
    preview: "bg-white text-slate-900 font-mono",
    headerWrap:
      "bg-[#0d1117] text-[#7ee787] -m-10 mb-7 p-6 text-left space-y-1.5",
    name: "text-2xl leading-tight font-bold text-[#7ee787]",
    contact: "text-slate-300",
    contactAccent: "text-[#7ee787]",
    sectionTitle:
      "font-bold text-xs text-slate-900 border-b-2 border-[#7ee787] pb-1",
    body: "text-slate-700",
    skillBadge:
      "inline-block px-2 py-0.5 rounded bg-[#0d1117] text-[#7ee787] text-[10px] mr-1 mb-1",
  },
};

const ResumeBuilder = () => {
  const { user } = useAuth();
  const [resumes, setResumes] = useState([]);
  const [activeResume, setActiveResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [latexModalOpen, setLatexModalOpen] = useState(false);

  const resumePreviewRef = useRef(null);

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const res = await api.get("/resumes");
      if (res.data.success) {
        setResumes(res.data.resumes || []);
        if (res.data.resumes.length > 0) {
          setActiveResume(res.data.resumes[0]);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateResume = async () => {
    try {
      const res = await api.post("/resumes", {
        title: `Resume_${new Date().toLocaleDateString().replace(/\//g, "-")}`,
        template: "classic",
      });
      if (res.data.success) {
        setResumes([res.data.resume, ...resumes]);
        setActiveResume(res.data.resume);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateActiveResume = (field, value) => {
    setActiveResume((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleUpdatePersonalInfo = (subfield, value) => {
    setActiveResume((prev) => ({
      ...prev,
      personal_info: {
        ...prev.personal_info,
        [subfield]: value,
      },
    }));
  };

  // List-section editors (Education / Experience / Projects / Skills /
  // Certifications / Achievements). Earlier the form only edited title,
  // personal info and summary — these sections were preview-only.
  const updateListItem = (section, idx, field, value) => {
    setActiveResume((prev) => ({
      ...prev,
      [section]: (prev[section] || []).map((it, i) =>
        i === idx ? { ...it, [field]: value } : it,
      ),
    }));
  };

  const addListItem = (section, item) => {
    setActiveResume((prev) => ({
      ...prev,
      [section]: [...(prev[section] || []), item],
    }));
  };

  const removeListItem = (section, idx) => {
    setActiveResume((prev) => ({
      ...prev,
      [section]: (prev[section] || []).filter((_, i) => i !== idx),
    }));
  };

  const updateStringItem = (section, idx, value) => {
    setActiveResume((prev) => ({
      ...prev,
      [section]: (prev[section] || []).map((it, i) => (i === idx ? value : it)),
    }));
  };

  const updateSkillItems = (idx, value) => {
    const items = value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    updateListItem("skills", idx, "items", items);
  };

  const inputCls =
    "w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs";
  const miniInputCls =
    "px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs";

  // Active template's style tokens (falls back to Classic while loading).
  const st = templateStyles[activeResume?.template] || templateStyles.classic;

  // Contact lines, empty values filtered out (earlier the preview printed
  // bare "•" separators when a field was empty).
  const contactMain = [
    activeResume?.personal_info?.email,
    activeResume?.personal_info?.phone,
    activeResume?.personal_info?.location,
  ].filter(Boolean);
  const contactLinks = [
    activeResume?.personal_info?.linkedin,
    activeResume?.personal_info?.github,
    activeResume?.personal_info?.portfolio,
  ].filter(Boolean);

  // Labelled contact entries for the Professional sidebar.
  const sidebarContact = [
    { label: "Email", value: activeResume?.personal_info?.email },
    { label: "Phone", value: activeResume?.personal_info?.phone },
    { label: "Location", value: activeResume?.personal_info?.location },
    { label: "LinkedIn", value: activeResume?.personal_info?.linkedin },
    { label: "GitHub", value: activeResume?.personal_info?.github },
    { label: "Portfolio", value: activeResume?.personal_info?.portfolio },
  ].filter((c) => c.value);

  // ---- Preview sections (shared by the single-column and sidebar layouts).
  // `dark` renders the section for the Professional sidebar (white on navy).
  const summarySection = (dark = false) =>
    activeResume?.summary ? (
      <div className="space-y-1">
        <h2 className={dark ? st.sidebarTitle : st.sectionTitle}>
          Professional Summary
        </h2>
        <p
          className={`text-[11px] leading-relaxed ${dark ? st.sidebarText : st.body}`}
        >
          {activeResume.summary}
        </p>
      </div>
    ) : null;

  const educationSection = (dark = false) => (
    <div className="space-y-2">
      <h2 className={dark ? st.sidebarTitle : st.sectionTitle}>Education</h2>
      {activeResume?.education?.map((edu, idx) => (
        <div
          key={idx}
          className="flex justify-between items-start gap-3 text-[11px]"
        >
          <div>
            <div
              className={`font-bold ${dark ? "text-white" : "text-slate-900"}`}
            >
              {edu.institution}
            </div>
            <div className={dark ? st.sidebarMuted : "text-slate-600"}>
              {edu.degree}
              {edu.score ? ` — ${edu.score}` : ""}
            </div>
            {edu.field_of_study && (
              <div className={dark ? st.sidebarMuted : "text-slate-600"}>
                {edu.field_of_study}
              </div>
            )}
          </div>
          <div
            className={`font-medium shrink-0 ${dark ? st.sidebarMuted : "text-slate-500"}`}
          >
            {edu.start_date} – {edu.end_date}
          </div>
        </div>
      ))}
    </div>
  );

  const experienceSection = (dark = false) =>
    activeResume?.experience?.length > 0 ? (
      <div className="space-y-2">
        <h2 className={dark ? st.sidebarTitle : st.sectionTitle}>Experience</h2>
        {activeResume.experience.map((exp, idx) => (
          <div key={idx} className="space-y-0.5 text-[11px]">
            <div className="flex justify-between items-center gap-3">
              <span
                className={`font-bold ${dark ? "text-white" : "text-slate-900"}`}
              >
                {exp.role} — {exp.company}
              </span>
              <span
                className={`font-medium shrink-0 ${dark ? st.sidebarMuted : "text-slate-500"}`}
              >
                {exp.start_date} – {exp.end_date}
              </span>
            </div>
            {exp.location && (
              <div className={dark ? st.sidebarMuted : "text-slate-500"}>
                {exp.location}
              </div>
            )}
            <p className={`leading-relaxed ${dark ? st.sidebarText : st.body}`}>
              {exp.description}
            </p>
          </div>
        ))}
      </div>
    ) : null;

  const projectsSection = (dark = false) => (
    <div className="space-y-2">
      <h2 className={dark ? st.sidebarTitle : st.sectionTitle}>Projects</h2>
      {activeResume?.projects?.map((proj, idx) => (
        <div key={idx} className="space-y-0.5 text-[11px]">
          <div className="flex justify-between items-center gap-3">
            <span
              className={`font-bold ${dark ? "text-white" : "text-slate-900"}`}
            >
              {proj.title}
            </span>
            <span
              className={`${dark ? "text-white/80" : st.contactAccent} font-semibold shrink-0`}
            >
              {proj.technologies}
            </span>
          </div>
          <p className={`leading-relaxed ${dark ? st.sidebarText : st.body}`}>
            {proj.description}
          </p>
        </div>
      ))}
    </div>
  );

  const skillsSection = (dark = false) => (
    <div className="space-y-2">
      <h2 className={dark ? st.sidebarTitle : st.sectionTitle}>
        Technical Skills
      </h2>
      {activeResume?.skills?.map((sk, idx) => (
        <div key={idx} className="text-[11px]">
          <div
            className={`font-bold ${dark ? "text-white" : "text-slate-900"}`}
          >
            {sk.category}
          </div>
          {st.skillBadge && !dark ? (
            <div>
              {sk.items?.map((item, i) => (
                <span key={i} className={st.skillBadge}>
                  {item}
                </span>
              ))}
            </div>
          ) : dark ? (
            <div>
              {sk.items?.map((item, i) => (
                <span key={i} className={st.sidebarSkill}>
                  {item}
                </span>
              ))}
            </div>
          ) : (
            <div className={st.body}>{sk.items?.join(", ")}</div>
          )}
        </div>
      ))}
    </div>
  );

  const certificationsSection = (dark = false) =>
    activeResume?.certifications?.length > 0 ? (
      <div className="space-y-2">
        <h2 className={dark ? st.sidebarTitle : st.sectionTitle}>
          Certifications
        </h2>
        {activeResume.certifications.map((cert, idx) => (
          <div
            key={idx}
            className="flex justify-between items-center gap-3 text-[11px]"
          >
            <span className={dark ? st.sidebarText : ""}>
              <span
                className={`font-bold ${dark ? "text-white" : "text-slate-900"}`}
              >
                {cert.name}
              </span>{" "}
              — {cert.issuer}
            </span>
            <span
              className={`font-medium shrink-0 ${dark ? st.sidebarMuted : "text-slate-500"}`}
            >
              {cert.date}
            </span>
          </div>
        ))}
      </div>
    ) : null;

  const achievementsSection = (dark = false) =>
    activeResume?.achievements?.length > 0 ? (
      <div className="space-y-1">
        <h2 className={dark ? st.sidebarTitle : st.sectionTitle}>
          Key Achievements
        </h2>
        <ul
          className={`list-disc pl-4 text-[11px] space-y-0.5 ${dark ? st.sidebarText : st.body}`}
        >
          {activeResume.achievements.map((ach, idx) => (
            <li key={idx}>{ach}</li>
          ))}
        </ul>
      </div>
    ) : null;

  // Single-column header (name + contact). Sidebar layout uses its own
  // header inside the main column, so this stays for the other templates.
  const headerBlock = (
    <div className={st.headerWrap}>
      <h1 className={st.name}>
        {activeResume?.personal_info?.full_name || "Kaushal Kumar Prajapati"}
      </h1>
      {contactMain.length > 0 && (
        <div
          className={`text-[11px] font-medium ${["classic", "academic"].includes(activeResume?.template) ? "text-center" : ""} ${st.contact}`}
        >
          {contactMain.join("  •  ")}
        </div>
      )}
      {contactLinks.length > 0 && (
        <div
          className={`text-[11px] font-semibold ${["classic", "academic"].includes(activeResume?.template) ? "text-center" : ""} ${st.contactAccent}`}
        >
          {contactLinks.join("  •  ")}
        </div>
      )}
    </div>
  );

  const handleSaveResume = async () => {
    if (!activeResume) return;
    setSaving(true);
    try {
      const res = await api.put(`/resumes/${activeResume._id}`, activeResume);
      if (res.data.success) {
        setResumes((prev) =>
          prev.map((r) => (r._id === activeResume._id ? res.data.resume : r)),
        );
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteResume = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm("Are you sure you want to delete this resume?")) return;
    try {
      await api.delete(`/resumes/${id}`);
      const updated = resumes.filter((r) => r._id !== id);
      setResumes(updated);
      if (activeResume?._id === id) {
        setActiveResume(updated[0] || null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDuplicateResume = async (id, e) => {
    e.stopPropagation();
    try {
      const res = await api.post(`/resumes/${id}/duplicate`);
      if (res.data.success) {
        setResumes([res.data.resume, ...resumes]);
        setActiveResume(res.data.resume);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleExportPDF = async () => {
    if (!resumePreviewRef.current) return;
    setExporting(true);

    try {
      const element = resumePreviewRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${activeResume.title || "Resume"}.pdf`);
    } catch (e) {
      console.error("PDF Export error:", e);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Banner matching uploaded design */}
      <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-[#032B2C] via-[#006D63]/80 to-[#02191F] border border-[#00BFA5]/30 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-3 z-10 max-w-xl">
          <span className="px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-bold uppercase tracking-wider">
            Resume Builder
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Create Your Professional Resume with{" "}
            <span className="text-gradient">PrepGo</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Build, edit and manage your resumes using placement-optimized
            templates or open the LaTeX code view.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={handleCreateResume}
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FF287A] to-[#FF9E19] text-white font-extrabold text-xs sm:text-sm shadow-md hover:scale-105 transition-all flex items-center gap-1.5"
            >
              Create New Resume <Plus size={16} />
            </button>
            <button
              onClick={() => setLatexModalOpen(true)}
              className="px-5 py-2.5 rounded-full border border-white/20 hover:bg-white/10 text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-all"
            >
              <Code size={15} /> Open LaTeX Editor
            </button>
          </div>
        </div>

        {/* Banner Graphic Thumbnail */}
        <div className="z-10 shrink-0 hidden md:block w-48 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
          <img
            src="/resume-ats.jpg"
            alt="Resume Builder"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>

      {/* My Resumes List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#17313C] dark:text-white">
            My Resumes
          </h2>
          <span className="text-xs text-slate-400 font-semibold">
            {resumes.length} Saved Resumes
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {resumes.map((r) => {
            const isSelected = activeResume?._id === r._id;
            return (
              <div
                key={r._id}
                onClick={() => setActiveResume(r)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                  isSelected
                    ? "bg-[#00BFA5]/10 border-[#00BFA5] shadow-md ring-1 ring-[#00BFA5]/40"
                    : "bg-white dark:bg-[#032B2C] border-slate-200 dark:border-white/10 hover:border-slate-300"
                }`}
              >
                <div className="flex items-center gap-3 truncate">
                  <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-[#FF287A] flex items-center justify-center shrink-0">
                    <FileText size={20} />
                  </div>
                  <div className="truncate">
                    <h3 className="font-bold text-xs sm:text-sm truncate">
                      {r.title}
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      Updated{" "}
                      {new Date(r.updatedAt || Date.now()).toLocaleDateString(
                        [],
                        { month: "short", day: "numeric", year: "numeric" },
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={(e) => handleDuplicateResume(r._id, e)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-100 dark:hover:bg-white/10"
                    title="Duplicate"
                  >
                    <Copy size={14} />
                  </button>
                  <button
                    onClick={(e) => handleDeleteResume(r._id, e)}
                    className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10"
                    title="Delete"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Resume Templates Picker */}
      <div className="space-y-3">
        <h2 className="text-lg font-bold">Resume Templates</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {templates.map((tpl) => {
            const isSelected = activeResume?.template === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => handleUpdateActiveResume("template", tpl.id)}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  isSelected
                    ? "bg-[#00BFA5]/15 border-[#00BFA5] shadow-sm ring-1 ring-[#00BFA5]"
                    : "bg-white dark:bg-[#032B2C] border-slate-200 dark:border-white/10 hover:border-slate-300"
                }`}
              >
                <div
                  className={`aspect-[3/4] rounded-xl bg-slate-100 dark:bg-[#02191F] border border-slate-300 dark:border-white/10 mb-2 overflow-hidden flex ${tpl.id === "professional" ? "flex-row" : "flex-col"}`}
                >
                  {tpl.id === "professional" ? (
                    <div
                      style={{ background: "#16324f", width: 12 }}
                      className="shrink-0"
                    />
                  ) : (
                    <div
                      style={{
                        background:
                          tpl.id === "modern"
                            ? "#006D63"
                            : tpl.id === "developer"
                              ? "#0d1117"
                              : tpl.id === "academic"
                                ? "#475569"
                                : tpl.id === "minimal"
                                  ? "#e2e8f0"
                                  : "#0f172a",
                        height: 26,
                      }}
                      className="shrink-0"
                    />
                  )}
                  <div className="flex-1 flex items-center justify-center text-xs font-mono font-bold text-slate-400">
                    {tpl.name}
                  </div>
                </div>
                <div className="text-xs font-bold flex items-center justify-between">
                  <span>{tpl.name}</span>
                  {isSelected && <Check size={14} className="text-[#00BFA5]" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Split Editor & Live Preview */}
      {activeResume && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
          {/* Left Column (5 cols): Content Form */}
          <div className="lg:col-span-5 rounded-3xl p-6 bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
              <h3 className="font-extrabold text-sm flex items-center gap-2">
                <Edit3 size={16} className="text-[#00BFA5]" /> Edit Resume
                Sections
              </h3>
              <button
                onClick={handleSaveResume}
                disabled={saving}
                className="px-4 py-1.5 rounded-full bg-[#00BFA5] text-[#02191F] font-bold text-xs shadow-sm hover:scale-105 transition-all"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>

            {/* Title */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400">
                Resume Document Title
              </label>
              <input
                type="text"
                value={activeResume.title}
                onChange={(e) =>
                  handleUpdateActiveResume("title", e.target.value)
                }
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs"
              />
            </div>

            {/* Personal Info */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Personal Information
              </h4>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={activeResume.personal_info?.full_name || ""}
                  onChange={(e) =>
                    handleUpdatePersonalInfo("full_name", e.target.value)
                  }
                  className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs"
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={activeResume.personal_info?.email || ""}
                  onChange={(e) =>
                    handleUpdatePersonalInfo("email", e.target.value)
                  }
                  className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs"
                />
                <input
                  type="text"
                  placeholder="Phone"
                  value={activeResume.personal_info?.phone || ""}
                  onChange={(e) =>
                    handleUpdatePersonalInfo("phone", e.target.value)
                  }
                  className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs"
                />
                <input
                  type="text"
                  placeholder="Location"
                  value={activeResume.personal_info?.location || ""}
                  onChange={(e) =>
                    handleUpdatePersonalInfo("location", e.target.value)
                  }
                  className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs"
                />
                <input
                  type="text"
                  placeholder="LinkedIn URL"
                  value={activeResume.personal_info?.linkedin || ""}
                  onChange={(e) =>
                    handleUpdatePersonalInfo("linkedin", e.target.value)
                  }
                  className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs"
                />
                <input
                  type="text"
                  placeholder="GitHub URL"
                  value={activeResume.personal_info?.github || ""}
                  onChange={(e) =>
                    handleUpdatePersonalInfo("github", e.target.value)
                  }
                  className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs"
                />
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-1 pt-2">
              <label className="text-xs font-semibold text-slate-400">
                Professional Summary
              </label>
              <textarea
                rows={3}
                value={activeResume.summary || ""}
                onChange={(e) =>
                  handleUpdateActiveResume("summary", e.target.value)
                }
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-[#02191F] border border-slate-200 dark:border-white/10 text-xs leading-relaxed resize-none"
              />
            </div>

            {/* Education — editable */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Education
              </h4>
              {(activeResume.education || []).map((edu, idx) => (
                <div
                  key={idx}
                  className="space-y-2 rounded-2xl border border-slate-200 dark:border-white/10 p-3"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Institution"
                      value={edu.institution || ""}
                      onChange={(e) =>
                        updateListItem(
                          "education",
                          idx,
                          "institution",
                          e.target.value,
                        )
                      }
                      className={miniInputCls}
                    />
                    <input
                      type="text"
                      placeholder="Degree"
                      value={edu.degree || ""}
                      onChange={(e) =>
                        updateListItem(
                          "education",
                          idx,
                          "degree",
                          e.target.value,
                        )
                      }
                      className={miniInputCls}
                    />
                    <input
                      type="text"
                      placeholder="Score / CGPA"
                      value={edu.score || ""}
                      onChange={(e) =>
                        updateListItem(
                          "education",
                          idx,
                          "score",
                          e.target.value,
                        )
                      }
                      className={miniInputCls}
                    />
                    <input
                      type="text"
                      placeholder="2023 – 2027"
                      value={`${edu.start_date || ""}${edu.start_date || edu.end_date ? " – " : ""}${edu.end_date || ""}`}
                      onChange={(e) => {
                        const [s, en] = e.target.value
                          .split("–")
                          .map((x) => x.trim());
                        updateListItem("education", idx, "start_date", s || "");
                        updateListItem("education", idx, "end_date", en || "");
                      }}
                      className={miniInputCls}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeListItem("education", idx)}
                    className="text-[11px] font-bold text-rose-500 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  addListItem("education", {
                    institution: "",
                    degree: "",
                    field_of_study: "",
                    start_date: "",
                    end_date: "",
                    score: "",
                  })
                }
                className="text-xs font-bold text-[#00BFA5] hover:underline"
              >
                + Add Education
              </button>
            </div>

            {/* Experience — editable */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Experience
              </h4>
              {(activeResume.experience || []).map((exp, idx) => (
                <div
                  key={idx}
                  className="space-y-2 rounded-2xl border border-slate-200 dark:border-white/10 p-3"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Company"
                      value={exp.company || ""}
                      onChange={(e) =>
                        updateListItem(
                          "experience",
                          idx,
                          "company",
                          e.target.value,
                        )
                      }
                      className={miniInputCls}
                    />
                    <input
                      type="text"
                      placeholder="Role"
                      value={exp.role || ""}
                      onChange={(e) =>
                        updateListItem(
                          "experience",
                          idx,
                          "role",
                          e.target.value,
                        )
                      }
                      className={miniInputCls}
                    />
                    <input
                      type="text"
                      placeholder="Start"
                      value={exp.start_date || ""}
                      onChange={(e) =>
                        updateListItem(
                          "experience",
                          idx,
                          "start_date",
                          e.target.value,
                        )
                      }
                      className={miniInputCls}
                    />
                    <input
                      type="text"
                      placeholder="End"
                      value={exp.end_date || ""}
                      onChange={(e) =>
                        updateListItem(
                          "experience",
                          idx,
                          "end_date",
                          e.target.value,
                        )
                      }
                      className={miniInputCls}
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="What did you do there?"
                    value={exp.description || ""}
                    onChange={(e) =>
                      updateListItem(
                        "experience",
                        idx,
                        "description",
                        e.target.value,
                      )
                    }
                    className={`${inputCls} resize-none`}
                  />
                  <button
                    type="button"
                    onClick={() => removeListItem("experience", idx)}
                    className="text-[11px] font-bold text-rose-500 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  addListItem("experience", {
                    company: "",
                    role: "",
                    location: "",
                    start_date: "",
                    end_date: "",
                    current: false,
                    description: "",
                  })
                }
                className="text-xs font-bold text-[#00BFA5] hover:underline"
              >
                + Add Experience
              </button>
            </div>

            {/* Projects — editable */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Projects
              </h4>
              {(activeResume.projects || []).map((proj, idx) => (
                <div
                  key={idx}
                  className="space-y-2 rounded-2xl border border-slate-200 dark:border-white/10 p-3"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Project title"
                      value={proj.title || ""}
                      onChange={(e) =>
                        updateListItem("projects", idx, "title", e.target.value)
                      }
                      className={miniInputCls}
                    />
                    <input
                      type="text"
                      placeholder="Technologies"
                      value={proj.technologies || ""}
                      onChange={(e) =>
                        updateListItem(
                          "projects",
                          idx,
                          "technologies",
                          e.target.value,
                        )
                      }
                      className={miniInputCls}
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="What did you build?"
                    value={proj.description || ""}
                    onChange={(e) =>
                      updateListItem(
                        "projects",
                        idx,
                        "description",
                        e.target.value,
                      )
                    }
                    className={`${inputCls} resize-none`}
                  />
                  <button
                    type="button"
                    onClick={() => removeListItem("projects", idx)}
                    className="text-[11px] font-bold text-rose-500 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  addListItem("projects", {
                    title: "",
                    technologies: "",
                    link: "",
                    description: "",
                  })
                }
                className="text-xs font-bold text-[#00BFA5] hover:underline"
              >
                + Add Project
              </button>
            </div>

            {/* Skills — editable (comma-separated items) */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Skills
              </h4>
              {(activeResume.skills || []).map((sk, idx) => (
                <div
                  key={idx}
                  className="space-y-2 rounded-2xl border border-slate-200 dark:border-white/10 p-3"
                >
                  <input
                    type="text"
                    placeholder="Category (e.g. Programming Languages)"
                    value={sk.category || ""}
                    onChange={(e) =>
                      updateListItem("skills", idx, "category", e.target.value)
                    }
                    className={inputCls}
                  />
                  <input
                    type="text"
                    placeholder="Items, comma separated"
                    value={(sk.items || []).join(", ")}
                    onChange={(e) => updateSkillItems(idx, e.target.value)}
                    className={inputCls}
                  />
                  <button
                    type="button"
                    onClick={() => removeListItem("skills", idx)}
                    className="text-[11px] font-bold text-rose-500 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  addListItem("skills", { category: "", items: [] })
                }
                className="text-xs font-bold text-[#00BFA5] hover:underline"
              >
                + Add Skill Group
              </button>
            </div>

            {/* Certifications — editable */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Certifications
              </h4>
              {(activeResume.certifications || []).map((cert, idx) => (
                <div
                  key={idx}
                  className="space-y-2 rounded-2xl border border-slate-200 dark:border-white/10 p-3"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Name"
                      value={cert.name || ""}
                      onChange={(e) =>
                        updateListItem(
                          "certifications",
                          idx,
                          "name",
                          e.target.value,
                        )
                      }
                      className={miniInputCls}
                    />
                    <input
                      type="text"
                      placeholder="Issuer"
                      value={cert.issuer || ""}
                      onChange={(e) =>
                        updateListItem(
                          "certifications",
                          idx,
                          "issuer",
                          e.target.value,
                        )
                      }
                      className={miniInputCls}
                    />
                    <input
                      type="text"
                      placeholder="Year"
                      value={cert.date || ""}
                      onChange={(e) =>
                        updateListItem(
                          "certifications",
                          idx,
                          "date",
                          e.target.value,
                        )
                      }
                      className={miniInputCls}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeListItem("certifications", idx)}
                    className="text-[11px] font-bold text-rose-500 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  addListItem("certifications", {
                    name: "",
                    issuer: "",
                    date: "",
                    url: "",
                  })
                }
                className="text-xs font-bold text-[#00BFA5] hover:underline"
              >
                + Add Certification
              </button>
            </div>

            {/* Achievements — editable, one per line */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Achievements
              </h4>
              {(activeResume.achievements || []).map((ach, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Achievement"
                    value={ach || ""}
                    onChange={(e) =>
                      updateStringItem("achievements", idx, e.target.value)
                    }
                    className={inputCls}
                  />
                  <button
                    type="button"
                    onClick={() => removeListItem("achievements", idx)}
                    className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 shrink-0"
                    title="Remove"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addListItem("achievements", "")}
                className="text-xs font-bold text-[#00BFA5] hover:underline"
              >
                + Add Achievement
              </button>
            </div>
          </div>

          {/* Right Column (7 cols): Clean A4 Resume Live Preview */}
          <div className="lg:col-span-7 flex flex-col space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                <Eye size={15} className="text-[#00BFA5]" /> Live A4 Resume
                Preview
              </div>
              <button
                onClick={handleExportPDF}
                disabled={exporting}
                className="px-4 py-2 rounded-full bg-[#00BFA5] hover:bg-[#14D4B5] text-[#02191F] font-bold text-xs shadow-md flex items-center gap-1.5"
              >
                <Download size={14} />{" "}
                {exporting ? "Generating PDF..." : "Download PDF"}
              </button>
            </div>

            {/* Printable A4 Paper Preview — design follows the chosen template.
                justify-start (not center): the A4 sheet is wider than this column
                on most laptops, and a centered overflowing flex child clips its
                LEFT edge where no scroll can reach it. Left-aligned, the sheet
                scrolls normally and nothing is cut off. */}
            <div className="rounded-3xl p-4 bg-slate-200/50 dark:bg-[#02191F]/40 border border-slate-300 dark:border-white/10 overflow-x-auto flex justify-start">
              <div
                ref={resumePreviewRef}
                className={`w-[210mm] min-h-[297mm] shadow-2xl text-xs ${st.preview} ${st.layout === "sidebar" ? "flex" : "p-10 space-y-6"}`}
                style={{ minWidth: "210mm" }}
              >
                {st.layout === "sidebar" ? (
                  <>
                    {/* Professional sidebar: contact, skills, certifications */}
                    <aside
                      className={`w-[62mm] shrink-0 ${st.sidebar} p-6 space-y-6`}
                    >
                      <div className="space-y-2">
                        <h2 className={st.sidebarTitle}>Contact</h2>
                        {sidebarContact.map((c, i) => (
                          <div key={i}>
                            <div className={st.sidebarLabel}>{c.label}</div>
                            <div
                              className={`text-[11px] break-all ${st.sidebarText}`}
                            >
                              {c.value}
                            </div>
                          </div>
                        ))}
                      </div>
                      {skillsSection(true)}
                      {certificationsSection(true)}
                    </aside>
                    {/* Professional main column: name + career story */}
                    <div className="flex-1 p-8 space-y-5 min-w-0">
                      <div className={st.headerWrap}>
                        <h1 className={st.name}>
                          {activeResume.personal_info?.full_name ||
                            "Kaushal Kumar Prajapati"}
                        </h1>
                      </div>
                      {summarySection()}
                      {experienceSection()}
                      {projectsSection()}
                      {educationSection()}
                      {achievementsSection()}
                    </div>
                  </>
                ) : (
                  <>
                    {headerBlock}
                    {summarySection()}
                    {educationSection()}
                    {experienceSection()}
                    {projectsSection()}
                    {skillsSection()}
                    {certificationsSection()}
                    {achievementsSection()}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LaTeX Editor Modal */}
      {latexModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#032B2C] border border-slate-200 dark:border-white/10 p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10">
              <h3 className="font-bold text-base flex items-center gap-2">
                <Code size={18} className="text-[#00BFA5]" /> LaTeX Resume Code
                Template
              </h3>
              <button
                onClick={() => setLatexModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            <textarea
              readOnly
              rows={12}
              className="w-full p-4 font-mono text-xs bg-[#02191F] text-emerald-400 rounded-2xl resize-none focus:outline-none"
              value={`\\documentclass[letterpaper,11pt]{article}
\\usepackage{latexsym}
\\usepackage[empty]{fullpage}
\\usepackage{titlesec}
\\usepackage{marvosym}
\\usepackage[usenames,dvipsnames]{color}
\\usepackage{verbatim}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{fancyhdr}

\\begin{document}
\\begin{center}
    \\textbf{\\Huge \\scshape ${activeResume?.personal_info?.full_name || "Kaushal Kumar Prajapati"}} \\\\ \\vspace{1pt}
    \\small ${activeResume?.personal_info?.phone} $|$ \\href{mailto:${activeResume?.personal_info?.email}}{${activeResume?.personal_info?.email}} $|$ 
    \\href{https://${activeResume?.personal_info?.linkedin}}{${activeResume?.personal_info?.linkedin}} $|$
    \\href{https://${activeResume?.personal_info?.github}}{${activeResume?.personal_info?.github}}
\\end{center}
\\section{Education}
\\textbf{${activeResume?.education?.[0]?.institution || "College of Engineering"}} \\hfill ${activeResume?.education?.[0]?.start_date} - ${activeResume?.education?.[0]?.end_date} \\\\
${activeResume?.education?.[0]?.degree || "B.Tech CSE"} (CGPA: 8.9)
\\end{document}`}
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setLatexModalOpen(false)}
                className="px-5 py-2 rounded-full bg-[#00BFA5] text-[#02191F] font-bold text-xs"
              >
                Close Editor
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeBuilder;
