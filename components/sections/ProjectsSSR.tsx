import { Rocket } from 'lucide-react';
import ProjectCard from '@/components/ui/ProjectCard';
import { FadeIn } from '@/components/ui/ClientWrapper';
import { Project } from '@/data/projects';

interface ProjectsSSRProps {
  projects: Project[];
}

export default function ProjectsSSR({ projects }: ProjectsSSRProps) {
  return (
    <section id="projects" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect mb-6">
              <Rocket className="w-4 h-4 text-lab-accent" />
              <span className="text-sm font-medium">Experiments & Prototypes</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Lab Projects</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Live micro-projects showcasing experiments in hosting, AI, SEO, and automation
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
