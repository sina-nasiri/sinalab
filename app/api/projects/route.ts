import { NextResponse } from 'next/server';
import { projects } from '@/data/projects';

export async function GET() {
  return NextResponse.json(projects);
}

export const dynamic = 'force-static';
export const revalidate = 3600;
