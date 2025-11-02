export interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  liveDemo?: string;
  github?: string;
  category: 'ai' | 'hosting' | 'seo' | 'automation' | 'tools';
}

export const projects: Project[] = [
  {
    id: 'dns-lookup-api',
    title: 'DNS Lookup API',
    description: 'Real-time DNS resolver built with Next.js and deployed on Cloudflare Workers for edge performance',
    stack: ['Next.js', 'Cloudflare Workers', 'TypeScript'],
    category: 'tools',
  },
  {
    id: 'ai-vps-configurator',
    title: 'AI VPS Configurator',
    description: 'GPT-powered tool that recommends optimal VPS configurations based on workload requirements',
    stack: ['Next.js', 'OpenAI API', 'TailwindCSS'],
    category: 'ai',
  },
  {
    id: 'seo-analyzer',
    title: 'SEO Analyzer & JSON Schema Validator',
    description: 'Comprehensive SEO analysis tool with structured data validation for enhanced search visibility',
    stack: ['Next.js', 'Schema.org', 'Lighthouse API'],
    category: 'seo',
  },
  {
    id: 'mt5-dashboard',
    title: 'MetaTrader Auto-Trade Dashboard',
    description: 'Real-time trading dashboard connecting MT5 terminal with custom MQL5 indicators and automated strategies',
    stack: ['MQL5', 'WebSocket', 'React', 'Chart.js'],
    category: 'automation',
  },
  {
    id: 'eeat-structured-data',
    title: 'E-E-A-T Structured Data Generator',
    description: 'Personal brand authority builder with automated schema markup for Google E-E-A-T signals',
    stack: ['Next.js', 'Schema.org', 'JSON-LD'],
    category: 'seo',
  },
  {
    id: 'hosting-comparator',
    title: 'VPS Price Comparator API',
    description: 'Real-time pricing and performance comparison across major VPS providers with live benchmarks',
    stack: ['Next.js API Routes', 'Vercel Edge', 'PostgreSQL'],
    category: 'hosting',
  },
];
