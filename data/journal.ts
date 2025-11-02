export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  description: string;
  tags: string[];
}

export const journalEntries: JournalEntry[] = [
  {
    id: 'monovm-nextjs-migration',
    date: '2025-10-15',
    title: 'MonoVM.com Migration to Next.js',
    description: 'Completed hybrid infrastructure migration testing via Cloudflare Workers. Performance improved by 40% on Core Web Vitals.',
    tags: ['Next.js', 'MonoVM', 'Performance', 'Cloudflare'],
  },
  {
    id: 'ai-schema-markup',
    date: '2025-09-28',
    title: 'AI-Generated Schema Markup for BestVPSHosting.io',
    description: 'Experimenting with GPT-4 to automatically generate and validate Product and Review schema markup. Initial results show 23% improvement in rich snippet display.',
    tags: ['AI', 'SEO', 'Schema.org', 'Automation'],
  },
  {
    id: 'edge-computing-test',
    date: '2025-09-10',
    title: 'Edge Computing for Global VPS Control Panel',
    description: 'Testing Vercel Edge Functions for real-time server monitoring across 15 global data centers. Latency reduced to <50ms globally.',
    tags: ['Edge Computing', 'Vercel', 'Performance', '1Gbits'],
  },
  {
    id: 'ai-keyword-clustering',
    date: '2025-08-22',
    title: 'AI Keyword Clustering for SEO Strategy',
    description: 'Built custom prompt chains for semantic keyword grouping. Processing 10K+ keywords with 94% accuracy in intent classification.',
    tags: ['AI', 'SEO', 'NLP', 'Automation'],
  },
];
