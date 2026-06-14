import { useState, useCallback } from 'react';
import { Plus, ArrowLeft } from 'lucide-react';
import { Layout } from '../components/layout';
import { TasksList, TaskForm } from '../components/tasks';
import { Alert, Button, Badge } from '../components/ui';
import { useTasks } from '../hooks';
import type { Project, Task, CreateTaskInput, UpdateTaskInput } from '../types';

interface TasksPageProps {
  project: Project;
  onBack: () => void;
}

const statusConfig = {
  active: { label: 'Active', variant: 'success' as const },
  completed: { label: 'Completed', variant: 'info' as const },
  archived: { label: 'Archived', variant: 'default' as const },
};

export function TasksPage({ project, onBack }: TasksPageProps) {
  const {
    tasks,
    loading,
    error,
    createTask,
    updateTask,
    deleteTask,
  } = useTasks(project.id);

  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState<Task | null>(null);
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleCreate = useCallback(async (data: CreateTaskInput | UpdateTaskInput) => {
    setSaving(true);
    try {
      await createTask(data as CreateTaskInput);
      setSuccessMessage('Task created successfully');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      console.error('Failed to create task:', err);
    } finally {
      setSaving(false);
    }
  }, [createTask]);

  const handleUpdate = useCallback(async (data: CreateTaskInput | UpdateTaskInput) => {
    if (!editTask) return;
    setSaving(true);
    try {
      await updateTask(editTask.id, data);
      setSuccessMessage('Task updated successfully');
      setTimeout(() => setSuccessMessage(null), 3000);
      setEditTask(null);
    } catch (err) {
      console.error('Failed to update task:', err);
    } finally {
      setSaving(false);
    }
  }, [editTask, updateTask]);

  const handleDelete = useCallback(async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await deleteTask(id);
      setSuccessMessage('Task deleted successfully');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      console.error('Failed to delete task:', err);
    }
  }, [deleteTask]);

  const handleStatusChange = useCallback(async (id: string, status: Task['status']) => {
    try {
      await updateTask(id, { status });
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  }, [updateTask]);

  const openEditForm = useCallback((task: Task) => {
    setEditTask(task);
    setShowForm(true);
  }, []);

  const handleFormClose = useCallback(() => {
    setShowForm(false);
    setEditTask(null);
  }, []);

  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const totalTasks = tasks.length;
  const progressPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <Layout
      currentView="tasks"
      onNavigate={() => {}}
      projectName={project.name}
      onBack={onBack}
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors w-fit"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Back to Projects</span>
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold text-slate-900">{project.name}</h1>
                <Badge variant={statusConfig[project.status].variant}>
                  {statusConfig[project.status].label}
                </Badge>
              </div>
              {project.description && (
                <p className="text-slate-500 mt-1">{project.description}</p>
              )}
            </div>
            <Button onClick={() => setShowForm(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Task
            </Button>
          </div>

          {totalTasks > 0 && (
            <div className="bg-white rounded-lg border border-slate-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">Progress</span>
                <span className="text-sm text-slate-500">
                  {completedTasks} of {totalTasks} tasks completed
                </span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <div className="text-right mt-1">
                <span className="text-xs font-medium text-slate-600">{progressPercentage}%</span>
              </div>
            </div>
          )}
        </div>

        {error && <Alert variant="error" title="Error">{error}</Alert>}
        {successMessage && <Alert variant="success">{successMessage}</Alert>}

        <TasksList
          tasks={tasks}
          loading={loading}
          onCreateTask={() => setShowForm(true)}
          onEditTask={openEditForm}
          onDeleteTask={handleDelete}
          onStatusChange={handleStatusChange}
        />
      </div>

      <TaskForm
        isOpen={showForm}
        onClose={handleFormClose}
        onSubmit={editTask ? handleUpdate : handleCreate}
        projectId={project.id}
        task={editTask}
        loading={saving}
      />
    </Layout>
  );
}
