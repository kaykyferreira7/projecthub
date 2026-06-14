import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('Supabase Client Configuration', () => {
  beforeEach(() => {
    vi.resetModules();
  });

  it('should throw error when environment variables are missing', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', '');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', '');

    await expect(import('./supabase')).rejects.toThrow(
      'Missing Supabase environment variables'
    );
  });

  it('should create client when environment variables are present', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'https://test.supabase.co');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'test-key');

    const { supabase } = await import('./supabase');
    expect(supabase).toBeDefined();
    expect(supabase.from).toBeDefined();
  });
});
