'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { FlaskConical, Code, Zap, Search } from 'lucide-react';

export default function TechPlayground() {
  const [jsonInput, setJsonInput] = useState('{"name": "Example", "type": "test"}');
  const [isValidJson, setIsValidJson] = useState(true);

  const validateJson = (input: string) => {
    try {
      JSON.parse(input);
      setIsValidJson(true);
    } catch {
      setIsValidJson(false);
    }
  };

  const handleJsonChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setJsonInput(value);
    validateJson(value);
  };

  const tools = [
    {
      icon: Code,
      title: 'JSON Schema Visualizer',
      description: 'Validate and visualize JSON data structures',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Zap,
      title: 'VPS Price Comparator',
      description: 'Real-time pricing across providers',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Search,
      title: 'SEO Analyzer',
      description: 'Check meta tags and structured data',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <section id="playground" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect mb-6">
            <FlaskConical className="w-4 h-4 text-lab-accent" />
            <span className="text-sm font-medium">Interactive Tools</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Live Tech Playground</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Test and experiment with interactive widgets and APIs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-6 rounded-xl glass-effect hover:bg-white/15 transition-all duration-300 border border-slate-700 hover:border-slate-600 group cursor-pointer"
            >
              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${tool.color} mb-4`}>
                <tool.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-lab-primary transition-colors">
                {tool.title}
              </h3>
              <p className="text-slate-400 text-sm">
                {tool.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Interactive JSON Validator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="p-8 rounded-xl glass-effect border border-slate-700"
        >
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Code className="w-6 h-6 text-lab-primary" />
            JSON Validator Demo
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-slate-300">
                Input JSON
              </label>
              <textarea
                value={jsonInput}
                onChange={handleJsonChange}
                className={`w-full h-48 p-4 rounded-lg bg-slate-900 border ${
                  isValidJson ? 'border-green-500' : 'border-red-500'
                } text-slate-100 font-mono text-sm focus:outline-none focus:ring-2 ${
                  isValidJson ? 'focus:ring-green-500' : 'focus:ring-red-500'
                }`}
                spellCheck={false}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-slate-300">
                Validation Result
              </label>
              <div className={`p-4 rounded-lg h-48 overflow-auto ${
                isValidJson ? 'bg-green-950/30 border border-green-500' : 'bg-red-950/30 border border-red-500'
              }`}>
                {isValidJson ? (
                  <div>
                    <div className="flex items-center gap-2 text-green-400 mb-3">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                      Valid JSON
                    </div>
                    <pre className="text-slate-300 text-xs font-mono overflow-auto">
                      {JSON.stringify(JSON.parse(jsonInput), null, 2)}
                    </pre>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-red-400">
                    <div className="w-2 h-2 bg-red-400 rounded-full" />
                    Invalid JSON - Please check syntax
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
