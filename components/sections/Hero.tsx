'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Beaker, Code2, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-lab-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-lab-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-lab-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect mb-6">
            <Beaker className="w-4 h-4 text-lab-primary" />
            <span className="text-sm font-medium">Welcome to the Lab</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
        >
          Sina's Lab
          <br />
          <span className="gradient-text">Where Ideas Come Alive</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xl md:text-2xl text-slate-400 mb-8 max-w-3xl mx-auto"
        >
          A personal experimentation ground for hosting innovations, AI prototypes, and automation tools
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-lg text-slate-500 mb-12"
        >
          Co-founder at{' '}
          <a
            href="https://monovm.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lab-primary hover:text-lab-secondary transition-colors font-semibold"
          >
            MonoVM
          </a>
          {' '}&{' '}
          <a
            href="https://1gbits.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lab-primary hover:text-lab-secondary transition-colors font-semibold"
          >
            1Gbits
          </a>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <Link
            href="#projects"
            className="group px-8 py-4 bg-gradient-to-r from-lab-primary to-lab-secondary rounded-lg font-semibold flex items-center gap-2 hover:scale-105 transition-transform"
          >
            <Code2 className="w-5 h-5" />
            View Projects
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="#journal"
            className="px-8 py-4 glass-effect rounded-lg font-semibold flex items-center gap-2 hover:bg-white/20 transition-colors"
          >
            <Sparkles className="w-5 h-5" />
            Read Case Studies
          </Link>
        </motion.div>

        {/* Tech stack badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 flex flex-wrap justify-center gap-3"
        >
          {['Next.js', 'Laravel', 'AI/ML', 'Cloudflare', 'SEO', 'Automation'].map((tech, i) => (
            <span
              key={tech}
              className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full text-sm text-slate-400"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
