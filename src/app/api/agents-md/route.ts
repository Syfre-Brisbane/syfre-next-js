import { AGENTS_MD } from '@/lib/agents-md';

// Reached through the /agents.md and /AGENTS.md rewrites in next.config.ts.
export const dynamic = 'force-static';

export function GET() {
  return new Response(AGENTS_MD, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
