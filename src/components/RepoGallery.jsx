import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaSearch } from 'react-icons/fa';

export default function RepoGallery({ repos, searchTerm, setSearchTerm, filterTech, setFilterTech, languages }) {
  return (
    <div className="section-panel">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-semibold text-white">GitHub Projects</h2>
          <p className="max-w-2xl text-slate-400 mt-2">
            Live repository feed from GitHub with search, filter, and project cards that stay up to date.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative block w-full sm:w-72">
            <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-500">
              <FaSearch />
            </span>
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search projects"
              className="w-full rounded-3xl border border-white/10 bg-slate-950/70 py-3 pl-12 pr-4 text-sm text-slate-100 outline-none transition focus:border-accent"
            />
          </label>
          <select
            value={filterTech}
            onChange={(e) => setFilterTech(e.target.value)}
            className="w-full rounded-3xl border border-white/10 bg-slate-950/80 py-3 px-4 text-sm text-slate-100 outline-none transition focus:border-accent sm:w-auto"
          >
            <option value="All">All technologies</option>
            {languages.map((language) => (
              <option key={language} value={language}>
                {language}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {repos.length === 0 ? (
          <div className="glass-card col-span-full py-16 text-center text-slate-400">No matching repositories found.</div>
        ) : (
          repos.map((repo) => (
            <motion.article
              key={repo.id}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="glass-card p-6"
            >
              <div className="mb-4 flex items-center justify-between text-slate-200">
                <h3 className="text-xl font-semibold">{repo.name}</h3>
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">{repo.language}</span>
              </div>
              <p className="min-h-[4.25rem] text-sm leading-6 text-slate-300">{repo.description}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                <span>★ {repo.stars}</span>
                <span>Updated {new Date(repo.updatedAt).toLocaleDateString()}</span>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-slate-100 transition hover:bg-accent/15"
                >
                  <FaGithub /> GitHub
                </a>
                <a
                  href={repo.homepage || repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-4 py-2 text-sm text-slate-100 transition hover:bg-accent/15"
                >
                  <FaExternalLinkAlt /> Live Demo
                </a>
              </div>
            </motion.article>
          ))
        )}
      </div>
    </div>
  );
}
