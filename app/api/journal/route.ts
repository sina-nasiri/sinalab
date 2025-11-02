import { NextResponse } from 'next/server';
import { journalEntries } from '@/data/journal';

export async function GET() {
  return NextResponse.json(journalEntries);
}

export const dynamic = 'force-static';
export const revalidate = 3600;
