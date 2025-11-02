import Navigation from '@/components/ui/Navigation';
import Footer from '@/components/ui/Footer';
import Hero from '@/components/sections/Hero';
import Projects from '@/components/sections/Projects';
import Journal from '@/components/sections/Journal';
import TechPlayground from '@/components/sections/TechPlayground';
import About from '@/components/sections/About';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Projects />
      <Journal />
      <TechPlayground />
      <About />
      <Footer />
    </main>
  );
}
