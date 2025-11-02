'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Globe, Server, Cloud } from 'lucide-react';

export default function About() {
  const companies = [
    {
      name: 'MonoVM',
      url: 'https://monovm.com',
      icon: Server,
      description: 'Premium VPS & Cloud Hosting Solutions',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      name: '1Gbits',
      url: 'https://1gbits.com',
      icon: Cloud,
      description: 'High-Performance Global Infrastructure',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const socialLinks = [
    { icon: Github, url: 'https://github.com/sina-nasiri', label: 'GitHub' },
    { icon: Linkedin, url: 'https://linkedin.com/in/sina-nasiri', label: 'LinkedIn' },
    { icon: Globe, url: 'https://sinanasiri.com', label: 'Website' },
    { icon: Mail, url: 'mailto:sina@sinanasiri.com', label: 'Email' },
  ];

  return (
    <section id="about" className="py-24 px-4 bg-slate-900/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">About & Contact</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Building the future of hosting infrastructure and experimenting with cutting-edge technologies
          </p>
        </motion.div>

        {/* Companies */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {companies.map((company, index) => (
            <motion.a
              key={company.name}
              href={company.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="p-8 rounded-xl glass-effect hover:bg-white/15 transition-all duration-300 border border-slate-700 hover:border-slate-600 text-center">
                <div className={`inline-flex p-4 rounded-lg bg-gradient-to-r ${company.color} mb-4`}>
                  <company.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2 group-hover:text-lab-primary transition-colors">
                  {company.name}
                </h3>
                <p className="text-slate-400">
                  {company.description}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="p-8 rounded-xl glass-effect border border-slate-700 mb-12"
        >
          <h3 className="text-2xl font-bold mb-4">About Sina</h3>
          <p className="text-slate-300 leading-relaxed mb-4">
            As co-founder of MonoVM and 1Gbits, I'm passionate about building scalable hosting solutions
            and exploring the intersection of infrastructure, AI, and web technologies. This lab serves as
            my personal playground for testing new ideas, experimenting with emerging technologies, and
            sharing what I learn along the way.
          </p>
          <p className="text-slate-300 leading-relaxed">
            From AI-powered VPS configurators to SEO automation tools, each project here represents a step
            in my journey to push the boundaries of what's possible in modern web development and hosting infrastructure.
          </p>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-xl font-bold mb-6">Connect</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1 }}
                className="p-4 rounded-lg glass-effect hover:bg-white/15 transition-all duration-300 border border-slate-700 hover:border-lab-primary group"
                aria-label={link.label}
              >
                <link.icon className="w-6 h-6 text-slate-400 group-hover:text-lab-primary transition-colors" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
