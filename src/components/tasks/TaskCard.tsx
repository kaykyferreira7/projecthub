import { Calendar, Circle, CheckCircle, MoreVertical, Trash2, Clock } from 'lucide-react';
import type { Task } from '../../types';
import { Badge } from '../ui';
import { useState } from 'react';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Task['status']) => void;
}

const statusConfig = {
  pending: { label: 'Pending', variant: 'warning' as const },
  in_progress: { label: 'In Progress', variant: 'info' as const },
  completed: { label: 'Completed', variant: 'success' as const },
};

const priorityConfig = {
  low: { label: 'Low', variant: 'default' as const },
  medium: { label: 'Medium', variant: 'warning' as const },
  high: { label: 'High', variant: 'danger' as const },
};

export function TaskCard({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) {
  const [showMenu, setShowMenu] = useState(false);

  const formattedDate = task.due_date
    ? new Date(task.due_date).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'short',
      })
    : null;

  const isOverdue =
    task.due_date &&
    new Date(task.due_date) < new Date() &&
    task.status !== 'completed';

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 group relative">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <button
            onClick={() => {
              const newStatus = task.status === 'completed' ? 'pending' : 'completed';
              onStatusChange(task.id, newStatus);
            }}
            className="flex-shrink-0 mt-0.5"
          >
            {task.status === 'completed' ? (
              <CheckCircle className="w-5 h-5 text-emerald-500" />
            ) : (
              <Circle className="w-5 h-5 text-slate-300 hover:text-slate-500 transition-colors" />
            )}
          </button>
          <div className="min-w-0 flex-1">
            <h3
              className={`font-medium ${task.status === 'completed' ? 'text-slate-400 line-through' : 'text-slate-900'}`}
            >
              {task.title}
            </h3>
            {task.description && (
              <p className="text-sm text-slate-500 mt-1 line-clamp-2">{task.description}</p>
            )}
            <div className="flex items-center gap-2 mt-3 flex-wrap">
              <Badge variant={statusConfig[task.status].variant}>
                {statusConfig[task.status].label}
              </Badge>
              <Badge variant={priorityConfig[task.priority].variant}>
                {priorityConfig[task.priority].label}
              </Badge>
              {formattedDate && (
                <span
                  className={`flex items-center text-xs gap-1 ${isOverdue ? 'text-red-500' : 'text-slate-400'}`}
                >
                  <Calendar className="w-3 h-3" />
                  {formattedDate}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="relative flex-shrink-0 ml-2">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 opacity-0 group-hover:opacity-100 transition-all duration-200"
          >
            <MoreVertical className="w-5 h-5" />
          </button>
          {showMenu && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowMenu(false)}
              />
              <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border border-slate-200 py-1 z-20">
                <button
                  onClick={() => {
                    onEdit(task);
                    setShowMenu(false);
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                >
                  <Clock className="w-4 h-4" />
                  Edit
                </button>
                {task.status !== 'in_progress' && (
                  <button
                    onClick={() => {
                      onStatusChange(task.id, 'in_progress');
                      setShowMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                  >
                    Mark In Progress
                  </button>
                )}
                <hr className="my-1 border-slate-200" />
                <button
                  onClick={() => {
                    onDelete(task.id);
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
    </div>
  );
}
