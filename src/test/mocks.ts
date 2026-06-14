import { vi } from 'vitest';

export const mockSupabaseClient = {
  from: vi.fn(() => mockSupabaseClient),
  select: vi.fn(() => mockSupabaseClient),
  insert: vi.fn(() => mockSupabaseClient),
  update: vi.fn(() => mockSupabaseClient),
  delete: vi.fn(() => mockSupabaseClient),
  eq: vi.fn(() => mockSupabaseClient),
  single: vi.fn(() => mockSupabaseClient),
  order: vi.fn(() => mockSupabaseClient),
};

vi.mock('@supabase/supabase-js', () => ({
  createClient: vi.fn(() => mockSupabaseClient),
}));

export const resetMocks = () => {
  mockSupabaseClient.from.mockReset();
  mockSupabaseClient.select.mockReset();
  mockSupabaseClient.insert.mockReset();
  mockSupabaseClient.update.mockReset();
  mockSupabaseClient.delete.mockReset();
  mockSupabaseClient.eq.mockReset();
  mockSupabaseClient.single.mockReset();
  mockSupabaseClient.order.mockReset();
};
