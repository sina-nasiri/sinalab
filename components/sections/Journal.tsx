'use client';

import { motion } from 'framer-motion';
import { BookOpen, Calendar, Tag } from 'lucide-react';
import { journalEntries } from '@/data/journal';

export default function Journal() {
  return (
    <section id="journal" className="py-24 px-4 bg-slate-900/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect mb-6">
            <BookOpen className="w-4 h-4 text-lab-secondary" />
            <span className="text-sm font-medium">Learning Log</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Experiments Journal</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            A timeline of experiments, migrations, and technical discoveries
          </p>
        </motion.div>

        <div className="space-y-6">
          {journalEntries.map((entry, index) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="p-6 rounded-xl glass-effect hover:bg-white/15 transition-all duration-300 border border-slate-700 hover:border-slate-600">
                <div className="flex flex-col md:flex-row gap-4">
                  {/* Date */}
                  <div className="flex items-center gap-2 text-lab-primary font-mono text-sm">
                    <Calendar className="w-4 h-4" />
                    {new Date(entry.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-lab-primary transition-colors">
                      {entry.title}
                    </h3>
                    <p className="text-slate-400 mb-4 leading-relaxed">
                      {entry.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-300"
                        >
                          <Tag className="w-3 h-3" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
