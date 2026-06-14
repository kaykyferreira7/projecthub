import type { ReactNode } from 'react';
import { Header } from './Header';

interface LayoutProps {
  children: ReactNode;
  currentView: 'projects' | 'tasks';
  onNavigate: (view: 'projects' | 'tasks') => void;
  projectName?: string;
  onBack?: () => void;
}

export function Layout({ children, currentView, onNavigate, projectName, onBack }: LayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header
        currentView={currentView}
        onNavigate={onNavigate}
        projectName={projectName}
        onBack={onBack}
      />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
