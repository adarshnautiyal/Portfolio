import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 pt-8 text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-slate-300">Designed and built by Adarsh Nautiyal</p>
          <p className="text-xs text-slate-500">© 2026. All rights reserved.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <a href="#home" className="text-slate-400 transition hover:text-white">Home</a>
          <a href="#projects" className="text-slate-400 transition hover:text-white">Projects</a>
          <a href="#experience" className="text-slate-400 transition hover:text-white">Experience</a>
          <a href="#contact" className="text-slate-400 transition hover:text-white">Contact</a>
        </div>
        <div className="flex items-center gap-4 text-slate-400">
          <a href="https://github.com/adarshnautiyal" target="_blank" rel="noreferrer" className="transition hover:text-white">
            <FaGithub />
          </a>
          <a href="https://linkedin.com/in/adarshnautiyal" target="_blank" rel="noreferrer" className="transition hover:text-white">
            <FaLinkedin />
          </a>
          <a href="mailto:adarshnautiyal@example.com" className="transition hover:text-white">
            <FaEnvelope />
          </a>
        </div>
      </div>
    </footer>
  );
}
