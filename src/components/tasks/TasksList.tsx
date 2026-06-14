import { Plus, CheckSquare } from 'lucide-react';
import type { Task } from '../../types';
import { Button, EmptyState, TaskCardSkeleton } from '../ui';
import { TaskCard } from './TaskCard';

interface TasksListProps {
  tasks: Task[];
  loading: boolean;
  onCreateTask: () => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onStatusChange: (id: string, status: Task['status']) => void;
}

export function TasksList({
  tasks,
  loading,
  onCreateTask,
  onEditTask,
  onDeleteTask,
  onStatusChange,
}: TasksListProps) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <TaskCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <EmptyState
        icon={<CheckSquare className="w-16 h-16" />}
        title="No tasks yet"
        description="Add your first task to this project"
        action={
          <Button onClick={onCreateTask}>
            <Plus className="w-4 h-4 mr-2" />
            Add Task
          </Button>
        }
      />
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={onEditTask}
          onDelete={onDeleteTask}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
}
