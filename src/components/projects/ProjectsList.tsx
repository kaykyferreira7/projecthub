import { Plus, FolderOpen } from 'lucide-react';
import type { Project } from '../../types';
import { Button, EmptyState, ProjectCardSkeleton } from '../ui';
import { ProjectCard } from './ProjectCard';

interface ProjectsListProps {
  projects: Project[];
  loading: boolean;
  onCreateProject: () => void;
  onViewProject: (project: Project) => void;
  onEditProject: (project: Project) => void;
  onDeleteProject: (id: string) => void;
  onStatusChange: (id: string, status: Project['status']) => void;
}

export function ProjectsList({
  projects,
  loading,
  onCreateProject,
  onViewProject,
  onEditProject,
  onDeleteProject,
  onStatusChange,
}: ProjectsListProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <ProjectCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <EmptyState
        icon={<FolderOpen className="w-16 h-16" />}
        title="No projects yet"
        description="Create your first project to start managing tasks"
        action={
          <Button onClick={onCreateProject}>
            <Plus className="w-4 h-4 mr-2" />
            Create Project
          </Button>
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onView={onViewProject}
          onEdit={onEditProject}
          onDelete={onDeleteProject}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
}
