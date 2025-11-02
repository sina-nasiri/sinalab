import Navigation from '@/components/ui/Navigation';
import Footer from '@/components/ui/Footer';
import Hero from '@/components/sections/Hero';
import ProjectsSSR from '@/components/sections/ProjectsSSR';
import JournalSSR from '@/components/sections/JournalSSR';
import TechPlayground from '@/components/sections/TechPlayground';
import About from '@/components/sections/About';
import { getProjects, getJournalEntries } from '@/lib/data-fetchers';

// Enable ISR (Incremental Static Regeneration)
export const revalidate = 3600; // Revalidate every hour

// This is now a Server Component with SSG
export default async function Home() {
  // Fetch data on the server
  const [projects, journalEntries] = await Promise.all([
    getProjects(),
    getJournalEntries(),
  ]);

  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <ProjectsSSR projects={projects} />
      <JournalSSR entries={journalEntries} />
      <TechPlayground />
      <About />
      <Footer />
    </main>
  );
}
