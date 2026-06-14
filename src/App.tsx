import { useState, useCallback } from 'react';
import { ProjectsPage, TasksPage } from './pages';
import type { Project } from './types';

function App() {
  const [currentView, setCurrentView] = useState<'projects' | 'tasks'>('projects');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleViewProjectTasks = useCallback((project: Project) => {
    setSelectedProject(project);
    setCurrentView('tasks');
  }, []);

  const handleBack = useCallback(() => {
    setSelectedProject(null);
    setCurrentView('projects');
  }, []);

  if (currentView === 'tasks' && selectedProject) {
    return <TasksPage project={selectedProject} onBack={handleBack} />;
  }

  return <ProjectsPage onViewProjectTasks={handleViewProjectTasks} />;
}

export default App;
