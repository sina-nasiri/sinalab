'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Project } from '@/data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const categoryColors = {
  ai: 'from-purple-500 to-pink-500',
  hosting: 'from-blue-500 to-cyan-500',
  seo: 'from-green-500 to-emerald-500',
  automation: 'from-orange-500 to-red-500',
  tools: 'from-yellow-500 to-amber-500',
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10"
        style={{ background: `linear-gradient(to right, var(--tw-gradient-stops))` }}
      />

      <div className="h-full p-6 rounded-xl glass-effect hover:bg-white/15 transition-all duration-300 border border-slate-700 hover:border-slate-600">
        {/* Category badge */}
        <div className="mb-4">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${categoryColors[project.category]} text-white`}>
            {project.category.toUpperCase()}
          </span>
        </div>

        <h3 className="text-xl font-bold mb-3 group-hover:text-lab-primary transition-colors">
          {project.title}
        </h3>

        <p className="text-slate-400 mb-4 text-sm leading-relaxed">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 bg-slate-800 rounded text-xs text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3 mt-auto pt-4">
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-lab-primary hover:text-lab-secondary transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-slate-400 hover:text-slate-200 transition-colors"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
