// Server-side data fetching functions
import { projects, Project } from '@/data/projects';
import { journalEntries, JournalEntry } from '@/data/journal';

// Simulate async data fetching (ready for future API integration)
export async function getProjects(): Promise<Project[]> {
  // In the future, replace with: await fetch('/api/projects')
  return Promise.resolve(projects);
}

export async function getJournalEntries(): Promise<JournalEntry[]> {
  // In the future, replace with: await fetch('/api/journal')
  return Promise.resolve(journalEntries);
}

export async function getProjectById(id: string): Promise<Project | undefined> {
  return Promise.resolve(projects.find(p => p.id === id));
}

// Enable ISR (Incremental Static Regeneration)
export const revalidate = 3600; // Revalidate every hour
