import { NextResponse } from 'next/server';

import { getNeetExamDate, REVALIDATE_SECONDS } from '@/lib/services/neetDateService';

export const revalidate = REVALIDATE_SECONDS;

export async function GET(): Promise<NextResponse> {
  const payload = await getNeetExamDate();

  return NextResponse.json(payload, {
    headers: {
      'Cache-Control': `s-maxage=${REVALIDATE_SECONDS}, stale-while-revalidate=120`
    }
  });
}
