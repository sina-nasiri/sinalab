'use client';

import { motion } from 'framer-motion';
import { Beaker } from 'lucide-react';
import Link from 'next/link';

export default function Navigation() {
  const navItems = [
    { label: 'Projects', href: '#projects' },
    { label: 'Journal', href: '#journal' },
    { label: 'Playground', href: '#playground' },
    { label: 'About', href: '#about' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-4"
    >
      <div className="max-w-7xl mx-auto">
        <div className="glass-effect rounded-full px-6 py-3 border border-slate-700">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 font-bold text-lg group">
              <div className="p-2 bg-gradient-to-r from-lab-primary to-lab-secondary rounded-lg group-hover:scale-110 transition-transform">
                <Beaker className="w-5 h-5 text-white" />
              </div>
              <span className="hidden sm:block">Sina's Lab</span>
            </Link>

            {/* Nav Items */}
            <div className="flex items-center gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-slate-300 hover:text-lab-primary transition-colors hidden md:block"
                >
                  {item.label}
                </Link>
              ))}

              {/* Mobile menu icon could go here */}
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
