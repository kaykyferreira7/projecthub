import { useState, useCallback } from 'react';
import { Plus } from 'lucide-react';
import { Layout } from '../components/layout';
import { ProjectsList, ProjectForm } from '../components/projects';
import { Alert, Button } from '../components/ui';
import { useProjects } from '../hooks';
import type { Project, CreateProjectInput, UpdateProjectInput } from '../types';

interface ProjectsPageProps {
  onViewProjectTasks: (project: Project) => void;
}

export function ProjectsPage({ onViewProjectTasks }: ProjectsPageProps) {
  const {
    projects,
    loading,
    error,
    createProject,
    updateProject,
    deleteProject,
  } = useProjects();

  const [showForm, setShowForm] = useState(false);
  const [editProject, setEditProject] = useState<Project | null>(null);
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleCreate = useCallback(async (data: CreateProjectInput | UpdateProjectInput) => {
    setSaving(true);
    try {
      await createProject(data as CreateProjectInput);
      setSuccessMessage('Project created successfully');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      console.error('Failed to create project:', err);
    } finally {
      setSaving(false);
    }
  }, [createProject]);

  const handleUpdate = useCallback(async (data: CreateProjectInput | UpdateProjectInput) => {
    if (!editProject) return;
    setSaving(true);
    try {
      await updateProject(editProject.id, data);
      setSuccessMessage('Project updated successfully');
      setTimeout(() => setSuccessMessage(null), 3000);
      setEditProject(null);
    } catch (err) {
      console.error('Failed to update project:', err);
    } finally {
      setSaving(false);
    }
  }, [editProject, updateProject]);

  const handleDelete = useCallback(async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this project? All tasks will be deleted.')) return;
    try {
      await deleteProject(id);
      setSuccessMessage('Project deleted successfully');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      console.error('Failed to delete project:', err);
    }
  }, [deleteProject]);

  const handleStatusChange = useCallback(async (id: string, status: Project['status']) => {
    try {
      await updateProject(id, { status });
      setSuccessMessage('Project status updated');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  }, [updateProject]);

  const openEditForm = useCallback((project: Project) => {
    setEditProject(project);
    setShowForm(true);
  }, []);

  const handleFormClose = useCallback(() => {
    setShowForm(false);
    setEditProject(null);
  }, []);

  return (
    <Layout currentView="projects" onNavigate={() => {}}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Projects</h1>
            <p className="text-slate-500 mt-1">Manage your projects and tasks</p>
          </div>
          <Button onClick={() => setShowForm(true)}>
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>

        {error && <Alert variant="error" title="Error">{error}</Alert>}
        {successMessage && <Alert variant="success">{successMessage}</Alert>}

        <ProjectsList
          projects={projects}
          loading={loading}
          onCreateProject={() => setShowForm(true)}
          onViewProject={onViewProjectTasks}
          onEditProject={openEditForm}
          onDeleteProject={handleDelete}
          onStatusChange={handleStatusChange}
        />
      </div>

      <ProjectForm
        isOpen={showForm}
        onClose={handleFormClose}
        onSubmit={editProject ? handleUpdate : handleCreate}
        project={editProject}
        loading={saving}
      />
    </Layout>
  );
}
