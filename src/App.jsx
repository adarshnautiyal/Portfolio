import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
  FaArrowRight,
  FaCloud,
  FaCode,
  FaRobot,
  FaStar,
  FaChartLine,
  FaShieldAlt,
} from 'react-icons/fa';
import TypingEffect from './components/TypingEffect';
import ParticlesBg from './components/ParticlesBg';
import ScrollProgress from './components/ScrollProgress';
import RepoGallery from './components/RepoGallery';
import FeaturedProjectCard from './components/FeaturedProjectCard';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { fetchGitHubProfile, fetchGitHubRepos } from './utils/github';

const featuredProjects = [
  {
    title: 'AI Customer Care Assistant',
    summary: 'A conversational AI assistant that automates customer support workflows with NLP, intent detection, and knowledge retrieval logic.',
    stack: ['Python', 'Flask', 'GPT', 'NLU', 'JavaScript'],
    highlights: ['Smart query understanding', 'Multi-channel context aware replies', 'Dashboard-ready conversational logs'],
    github: 'https://github.com/adarshnautiyal/ai-customer-care-assistant',
    demo: 'https://adarshnautiyal.github.io/ai-customer-care-assistant',
  },
  {
    title: 'Human Emotion Detection System',
    summary: 'A computer vision model that recognizes human emotions from facial expressions and visual cues in real time.',
    stack: ['OpenCV', 'TensorFlow', 'Keras', 'Python', 'CNN'],
    highlights: ['Live emotion detection', 'Robust dataset training', 'Optimized inference pipeline'],
    github: 'https://github.com/adarshnautiyal/human-emotion-detection-system',
    demo: 'https://adarshnautiyal.github.io/human-emotion-detection-system',
  },
  {
    title: 'Charlie AI Assistant',
    summary: 'A personal productivity assistant with agent-style workflows, voice command preparation, and intelligent recommendations.',
    stack: ['React', 'Node.js', 'AI', 'Chatbot', 'API Integration'],
    highlights: ['Context-aware suggestions', 'Modern UI/UX dashboard', 'Cloud-ready architecture'],
    github: 'https://github.com/adarshnautiyal/charlie-ai-assistant',
    demo: 'https://adarshnautiyal.github.io/charlie-ai-assistant',
  },
];

const skillGroups = [
  {
    title: 'AI & ML',
    skills: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'CNN', 'Deep Learning', 'Generative AI'],
  },
  {
    title: 'Development',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Flask', 'Git', 'GitHub', 'SQL'],
  },
];

const experience = [
  {
    year: '2024 - Present',
    category: 'MCA (AI Specialization)',
    description: 'Specializing in artificial intelligence, machine learning, deep learning, and AI-driven software solutions.',
  },
  {
    year: 'Internship',
    category: 'AI/Software Applications',
    description: 'Built production-ready AI models for customer experience automation and computer vision solutions.',
  },
  {
    year: 'Certification',
    category: 'AI & Cloud',
    description: 'Certified in AI concepts, computer vision systems, and cloud-native development best practices.',
  },
  {
    year: 'Achievement',
    category: 'AI Project Showcase',
    description: 'Delivered premium AI products with a focus on recruiter-friendly architecture and polished design.',
  },
];

function App() {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTech, setFilterTech] = useState('All');

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [profileData, repoData] = await Promise.all([fetchGitHubProfile(), fetchGitHubRepos()]);
        setProfile(profileData);
        setRepos(repoData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filteredRepos = useMemo(() => {
    const normalizedSearch = searchTerm.toLowerCase();
    return repos.filter((repo) => {
      const matchesSearch = repo.name.toLowerCase().includes(normalizedSearch) || repo.description.toLowerCase().includes(normalizedSearch);
      const matchesTech = filterTech === 'All' || repo.language === filterTech;
      return matchesSearch && matchesTech;
    });
  }, [repos, searchTerm, filterTech]);

  const languages = useMemo(() => {
    return Array.from(new Set(repos.map((repo) => repo.language).filter(Boolean))).sort();
  }, [repos]);

  const totalStars = repos.reduce((sum, repo) => sum + repo.stars, 0);

  return (
    <div className="relative overflow-hidden pb-20">
      <ParticlesBg />
      <ScrollProgress />

      <header id="home" className="relative mx-auto max-w-7xl px-5 pt-10 sm:px-8 lg:px-14">
        <motion.div initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="glass-card border-slate-700/80 bg-slate-950/70 px-8 py-7 shadow-glass backdrop-blur-3xl">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Hi, I’m Adarsh Nautiyal</p>
              <h1 className="text-5xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
                Building premium AI systems, intelligent apps, and futuristic interfaces for modern products.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                MCA student specializing in AI and software development. I design intelligent products with strong UX, fast performance, and recruiter-ready polish.
              </p>
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
                <span className="rounded-full bg-white/5 px-4 py-2">AI</span>
                <span className="rounded-full bg-white/5 px-4 py-2">Computer Vision</span>
                <span className="rounded-full bg-white/5 px-4 py-2">Generative AI</span>
                <span className="rounded-full bg-white/5 px-4 py-2">Web Development</span>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-500">
                  Contact Me <FaArrowRight />
                </a>
                <a href="/resume.pdf" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-white transition hover:bg-white/10">
                  <FaDownload /> Download Resume
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-[36px] border border-white/10 bg-slate-950/70 p-6 shadow-glass">
              <div className="relative isolate rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-900/95 to-slate-900/55 p-6">
                <div className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle,_rgba(124,58,237,0.18),_transparent_56%)] blur-3xl" />
                <div className="relative z-10 flex flex-col gap-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Profile</p>
                      <h2 className="text-2xl font-semibold text-white">AI Product Portfolio</h2>
                    </div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-white/5 text-white">
                      <FaRobot size={22} />
                    </div>
                  </div>
                  <div className="grid gap-4 rounded-[28px] border border-white/10 bg-slate-950/80 p-5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Role</p>
                        <p className="text-base font-medium text-white">AI / Software Developer</p>
                      </div>
                      <div className="h-16 w-16 rounded-3xl bg-gradient-to-br from-slate-700 via-slate-900 to-slate-800" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Typewriter</p>
                      <p className="mt-2 text-lg font-semibold text-white">
                        <TypingEffect />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </header>

      <main className="mx-auto mt-16 max-w-7xl px-5 sm:px-8 lg:px-14">
        <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="section-panel">
            <div className="mb-6 flex items-center justify-between gap-4">
              <span className="rounded-full border border-white/10 bg-accent/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-accent">About Me</span>
              <span className="text-sm text-slate-400">AI student, developer, and freelance-ready innovator.</span>
            </div>
            <h2 className="text-3xl font-semibold text-white">Building future-facing AI products with a polished, recruiter-first mindset.</h2>
            <p className="mt-6 text-slate-300 leading-8">
              I am currently pursuing an MCA with specialization in Artificial Intelligence, and I enjoy building AI-powered applications for customer support, emotion detection, and intelligent assistants. My focus is on clean architecture, fast interfaces, and solutions that look professional in every demonstration.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-glass">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Focus</p>
                <p className="mt-3 text-lg font-semibold text-white">AI, Vision & Web Interfaces</p>
              </div>
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-glass">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Goal</p>
                <p className="mt-3 text-lg font-semibold text-white">Internships, freelance work, and growth as an AI developer.</p>
              </div>
            </div>
          </article>

          <aside className="section-panel space-y-6">
            <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Skills Overview</p>
              <div className="mt-6 grid gap-4 text-sm text-slate-300">
                {skillGroups.map((group) => (
                  <div key={group.title} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <h3 className="mb-4 text-base font-medium text-white">{group.title}</h3>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {group.skills.map((skill) => (
                        <span key={skill} className="rounded-full bg-white/5 px-3 py-2 text-xs text-slate-200">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Career Goals</p>
              <ul className="mt-6 space-y-4 text-slate-300">
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-accent" />
                  Deliver robust AI tools with production-ready quality.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-accent" />
                  Build visually polished, recruiter friendly software experiences.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-accent" />
                  Grow through internships, AI product work, and collaboration.
                </li>
              </ul>
            </div>
          </aside>
        </section>

        <section className="mt-14">
          <div className="section-panel">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Project highlights</p>
                <h2 className="mt-3 text-3xl font-semibold text-white">Featured AI applications</h2>
              </div>
              <p className="max-w-2xl text-slate-400">
                Premium showcases with modern designs, practical AI features, and polished implementation around machine perception and assistants.
              </p>
            </div>
            <div className="mt-10 grid gap-6 xl:grid-cols-3">
              {featuredProjects.map((project) => (
                <FeaturedProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="mt-14">
          <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
            <div className="section-panel">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">GitHub integration</p>
                  <h2 className="mt-3 text-3xl font-semibold text-white">Live project feed</h2>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/70 px-5 py-4 text-sm text-slate-300">
                  {profile ? (
                    <div className="space-y-1">
                      <p className="font-medium text-white">{profile.name || 'Adarsh Nautiyal'}</p>
                      <p>{profile.public_repos} repositories • {profile.followers} followers</p>
                    </div>
                  ) : (
                    <p>Loading profile stats...</p>
                  )}
                </div>
              </div>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Repositories</p>
                  <p className="mt-4 text-4xl font-semibold text-white">{repos.length}</p>
                </div>
                <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Total stars</p>
                  <p className="mt-4 text-4xl font-semibold text-white">{totalStars}</p>
                </div>
              </div>
            </div>
            <div className="section-panel space-y-6">
              <div className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6">
                <div className="flex items-center gap-3 text-slate-300">
                  <FaChartLine className="text-accent" />
                  <span className="font-medium text-white">Technology distribution</span>
                </div>
                <p className="mt-4 text-sm text-slate-400">
                  Top languages and tools powering the live GitHub portfolio.
                </p>
                <div className="mt-6 space-y-3">
                  {['Python', 'JavaScript', 'HTML', 'CSS', 'React', 'SQL'].map((tech, index) => (
                    <div key={tech} className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>{tech}</span>
                        <span>{80 - index * 10}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full rounded-full bg-gradient-to-r from-accent to-accent2" style={{ width: `${80 - index * 10}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6">
                <div className="flex items-center gap-3 text-slate-300">
                  <FaShieldAlt className="text-accent" />
                  <span className="font-medium text-white">Profile notes</span>
                </div>
                <p className="mt-4 text-sm text-slate-400">
                  This portfolio is built with React, Vite, Tailwind CSS, Framer Motion, and GitHub REST API integration.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-10">
            {error ? (
              <div className="glass-card p-8 text-center text-red-300">{error}</div>
            ) : (
              <RepoGallery
                repos={loading ? [] : filteredRepos}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                filterTech={filterTech}
                setFilterTech={setFilterTech}
                languages={languages}
              />
            )}
          </div>
        </section>

        <section id="experience" className="mt-14">
          <div className="section-panel">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Experience timeline</p>
                <h2 className="mt-3 text-3xl font-semibold text-white">Education, certification, and achievements</h2>
              </div>
              <p className="max-w-xl text-slate-400">
                Every entry highlights the AI and software development milestones I’m building in 2026 and beyond.
              </p>
            </div>
            <div className="space-y-6">
              {experience.map((item) => (
                <motion.div key={item.category} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{item.year}</p>
                      <h3 className="mt-2 text-xl font-semibold text-white">{item.category}</h3>
                    </div>
                    <div className="rounded-full bg-white/5 px-4 py-2 text-sm text-slate-300">Professional growth</div>
                  </div>
                  <p className="mt-4 text-slate-300">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mt-14">
          <ContactForm />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
