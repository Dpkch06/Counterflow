import { request, type FullConfig } from '@playwright/test';

export default async function globalSetup(config: FullConfig): Promise<void> {
  const baseURL = config.projects[0]?.use.baseURL;
  if (typeof baseURL !== 'string') throw new Error('Counterflow requires a local base URL.');

  const context = await request.newContext({ baseURL });
  try {
    const deadline = Date.now() + 15_000;
    let ready = false;
    while (Date.now() < deadline) {
      try {
        const response = await context.get('/api/ready');
        if (response.ok()) {
          const body: unknown = await response.json();
          if (typeof body === 'object' && body !== null && 'storage' in body && body.storage === 'memory') {
            ready = true;
            break;
          }
          throw new Error('VORTEX is not running in legacy in-memory mode.');
        }
      } catch (error) {
        if (error instanceof Error && error.message === 'VORTEX is not running in legacy in-memory mode.') throw error;
      }
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    if (!ready) throw new Error(`VORTEX at ${baseURL} did not become healthy in memory mode.`);
  } finally {
    await context.dispose();
  }
}
