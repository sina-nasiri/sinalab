'use client';

import { Heart, Code } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-slate-800">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <p className="text-slate-400 flex items-center justify-center gap-2 mb-4">
            Built with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> and{' '}
            <Code className="w-4 h-4 text-lab-primary" /> by Sina Nasiri
          </p>
          <p className="text-slate-500 text-sm">
            Powered by Next.js 15 • Deployed on Vercel • {new Date().getFullYear()}
          </p>
          <div className="mt-4 flex items-center justify-center gap-4 text-sm">
            <a
              href="https://monovm.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-lab-primary transition-colors"
            >
              MonoVM
            </a>
            <span className="text-slate-700">•</span>
            <a
              href="https://1gbits.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-lab-primary transition-colors"
            >
              1Gbits
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
