import { Folder, MoreVertical, Archive, CheckCircle, Trash2 } from 'lucide-react';
import type { Project } from '../../types';
import { Badge, Button, Card, CardContent } from '../ui';
import { useState } from 'react';

interface ProjectCardProps {
  project: Project;
  onView: (project: Project) => void;
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Project['status']) => void;
}

const statusConfig = {
  active: { label: 'Active', variant: 'success' as const },
  completed: { label: 'Completed', variant: 'info' as const },
  archived: { label: 'Archived', variant: 'default' as const },
};

export function ProjectCard({ project, onView, onEdit, onDelete, onStatusChange }: ProjectCardProps) {
  const [showMenu, setShowMenu] = useState(false);

  const formattedDate = new Date(project.created_at).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <Card hover onClick={() => onView(project)} className="group relative">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3 min-w-0">
            <div className="p-2 bg-slate-100 rounded-lg flex-shrink-0">
              <Folder className="w-5 h-5 text-slate-600" />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-slate-900 truncate">{project.name}</h3>
              {project.description && (
                <p className="text-sm text-slate-500 mt-1 line-clamp-2">{project.description}</p>
              )}
              <p className="text-xs text-slate-400 mt-2">{formattedDate}</p>
            </div>
          </div>
          <div className="relative flex-shrink-0 ml-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu(!showMenu);
              }}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 opacity-0 group-hover:opacity-100 transition-all duration-200"
            >
              <MoreVertical className="w-5 h-5" />
            </button>
            {showMenu && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowMenu(false);
                  }}
                />
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-slate-200 py-1 z-20">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onEdit(project);
                      setShowMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <Folder className="w-4 h-4" />
                    Edit
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onStatusChange(
                        project.id,
                        project.status === 'active' ? 'completed' : 'active'
                      );
                      setShowMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Mark as {project.status === 'active' ? 'Completed' : 'Active'}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onStatusChange(project.id, 'archived');
                      setShowMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <Archive className="w-4 h-4" />
                    Archive
                  </button>
                  <hr className="my-1 border-slate-200" />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(project.id);
                      setShowMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <Badge variant={statusConfig[project.status].variant}>
            {statusConfig[project.status].label}
          </Badge>
          <Button variant="ghost" size="sm" onClick={(e) => {
            e.stopPropagation();
            onView(project);
          }}>
            View Tasks
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
