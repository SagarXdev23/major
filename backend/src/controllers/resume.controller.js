import Resume from '../models/Resume.js';
import { logUserActivity, checkAndAwardAchievements } from '../utils/activity.js';

// @desc    Get all user resumes
// @route   GET /api/resumes
export const getResumes = async (req, res, next) => {
  try {
    const resumes = await Resume.find({ user_id: req.user.id }).sort({ updatedAt: -1 });
    res.status(200).json({
      success: true,
      count: resumes.length,
      resumes,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new resume
// @route   POST /api/resumes
export const createResume = async (req, res, next) => {
  try {
    const { title, template, personal_info, education, experience, projects, skills, certifications, achievements, summary } = req.body;
    const userId = req.user.id;

    const resume = await Resume.create({
      user_id: userId,
      title: title || 'Placement Resume',
      template: template || 'classic',
      personal_info: personal_info || {
        full_name: req.user.name,
        email: req.user.email,
        phone: '+91 9876543210',
        location: 'New Delhi, India',
        linkedin: 'linkedin.com/in/student',
        github: 'github.com/student',
        portfolio: 'student.dev',
      },
      summary: summary || 'Enthusiastic Computer Science engineering student with a solid background in data structures, algorithms, and full-stack web development. Eager to contribute to high-impact software projects.',
      education: education || [
        {
          institution: 'B.Tech in Computer Science & Engineering',
          degree: 'Bachelor of Technology',
          field_of_study: 'Computer Science',
          start_date: '2023',
          end_date: '2027',
          score: '8.8 CGPA',
        },
      ],
      experience: experience || [
        {
          company: 'Tech Solutions Inc.',
          role: 'Software Developer Intern',
          location: 'Remote',
          start_date: 'Jun 2026',
          end_date: 'Aug 2026',
          current: false,
          description: 'Engineered RESTful backend microservices handling 2,000+ daily requests. Implemented query caching with Redis, reducing latency by 35%.',
        },
      ],
      projects: projects || [
        {
          title: 'PrepGo Placement Platform',
          technologies: 'React, Node.js, Express, MongoDB, Tailwind CSS',
          link: 'https://github.com/student/prepgo',
          description: 'Built a full-stack integrated preparation suite for placement readiness with interactive coding & SQL execution engines and ATS resume checker.',
        },
      ],
      skills: skills || [
        { category: 'Programming Languages', items: ['Java', 'C++', 'Python', 'JavaScript'] },
        { category: 'Web Technologies', items: ['React', 'Node.js', 'Express', 'Tailwind CSS'] },
        { category: 'Databases & Tools', items: ['MongoDB', 'SQL', 'Git', 'Docker'] },
      ],
      certifications: certifications || [
        { name: 'Full-Stack Web Development Bootcamp', issuer: 'Coursera', date: '2026', url: '' },
      ],
      achievements: achievements || [
        '5-star problem solver on HackerRank',
        'Solved 250+ DSA problems across platforms',
      ],
      ats_score: 87,
    });

    await logUserActivity(userId, 'resume', `Created new resume: ${resume.title}`, { resumeId: resume._id });
    await checkAndAwardAchievements(userId, 'Resume');

    res.status(201).json({
      success: true,
      resume,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single resume
// @route   GET /api/resumes/:id
export const getResumeById = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      user_id: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    res.status(200).json({
      success: true,
      resume,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update resume
// @route   PUT /api/resumes/:id
export const updateResume = async (req, res, next) => {
  try {
    let resume = await Resume.findOne({
      _id: req.params.id,
      user_id: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    const fields = [
      'title', 'template', 'personal_info', 'summary', 'education',
      'experience', 'projects', 'skills', 'certifications', 'achievements',
      'languages', 'ats_score', 'is_default'
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        resume[field] = req.body[field];
      }
    });

    await resume.save();

    await logUserActivity(req.user.id, 'resume', `Updated resume: ${resume.title}`, { resumeId: resume._id });

    res.status(200).json({
      success: true,
      message: 'Resume updated successfully',
      resume,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete resume
// @route   DELETE /api/resumes/:id
export const deleteResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOneAndDelete({
      _id: req.params.id,
      user_id: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Resume deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Duplicate resume
// @route   POST /api/resumes/:id/duplicate
export const duplicateResume = async (req, res, next) => {
  try {
    const original = await Resume.findOne({
      _id: req.params.id,
      user_id: req.user.id,
    });

    if (!original) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    const obj = original.toObject();
    delete obj._id;
    delete obj.createdAt;
    delete obj.updatedAt;

    obj.title = `${original.title} (Copy)`;

    const duplicated = await Resume.create(obj);

    res.status(201).json({
      success: true,
      resume: duplicated,
    });
  } catch (error) {
    next(error);
  }
};
