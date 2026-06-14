import { describe, it, expect, beforeEach, vi } from 'vitest';
import { projectService } from './projectService';

const mockProject = {
  id: '1',
  name: 'Test Project',
  description: 'Test Description',
  status: 'active' as const,
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-01T00:00:00Z',
};

vi.mock('../lib/supabase', () => ({
  supabase: {
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        order: vi.fn(async () => ({ data: [mockProject], error: null })),
      })),
      insert: vi.fn(() => ({
        select: vi.fn(() => ({
          single: vi.fn(async () => ({ data: mockProject, error: null })),
        })),
      })),
      update: vi.fn(() => ({
        eq: vi.fn(() => ({
          select: vi.fn(() => ({
            single: vi.fn(async () => ({ data: mockProject, error: null })),
          })),
        })),
      })),
      delete: vi.fn(() => ({
        eq: vi.fn(async () => ({ error: null })),
      })),
    })),
  },
}));

describe('ProjectService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('getAll', () => {
    it('should fetch all projects', async () => {
      const projects = await projectService.getAll();
      expect(projects).toEqual([mockProject]);
    });
  });

  describe('create', () => {
    it('should create a new project', async () => {
      const input = { name: 'New Project' };
      const result = await projectService.create(input);
      expect(result).toEqual(mockProject);
    });
  });

  describe('delete', () => {
    it('should delete a project', async () => {
      await expect(projectService.delete('1')).resolves.not.toThrow();
    });
  });
});
