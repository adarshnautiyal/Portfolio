import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

export default function FeaturedProjectCard({ project }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      className="glass-card overflow-hidden"
    >
      <div className="relative overflow-hidden bg-slate-950/60 p-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.14),_transparent_35%)]"></div>
        <div className="relative flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.32em] text-slate-400">Premium Project</p>
              <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
            </div>
          </div>
          <div className="h-48 rounded-3xl bg-white/5 p-5 text-slate-300">
            <div className="flex h-full flex-col justify-between">
              <p className="text-sm leading-6">{project.summary}</p>
              <div className="mt-4 grid gap-2 text-xs text-slate-400">
                {project.highlights.map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    • {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-slate-300">
            {project.stack.map((item) => (
              <span key={item} className="rounded-full bg-white/5 px-3 py-1">
                {item}
              </span>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-slate-100 transition hover:bg-accent/15"
            >
              <FaGithub /> GitHub
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900/75 px-4 py-2 text-sm text-slate-100 transition hover:bg-accent/15"
            >
              <FaExternalLinkAlt /> Live Demo
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
