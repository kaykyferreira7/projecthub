import { LayoutGrid, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../ui';

interface HeaderProps {
  currentView: 'projects' | 'tasks';
  onNavigate: (view: 'projects' | 'tasks') => void;
  projectName?: string;
  onBack?: () => void;
}

export function Header({ currentView, onNavigate, projectName, onBack }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
                <LayoutGrid className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-slate-900 hidden sm:block">ProjectHub</span>
            </div>
            {projectName && (
              <>
                <span className="text-slate-300 hidden sm:block">/</span>
                <span className="text-slate-600 font-medium hidden sm:block">{projectName}</span>
              </>
            )}
          </div>

          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => onNavigate('projects')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center gap-2 ${
                currentView === 'projects'
                  ? 'bg-slate-100 text-slate-900'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              Projects
            </button>
            {currentView === 'tasks' && onBack && (
              <div className="h-6 w-px bg-slate-200 mx-2" />
            )}
          </nav>

          <div className="flex items-center gap-3">
            {currentView === 'tasks' && onBack && (
              <Button variant="ghost" size="sm" onClick={onBack} className="md:hidden">
                <X className="w-4 h-4 mr-1" />
                Close
              </Button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-100">
            <button
              onClick={() => {
                onNavigate('projects');
                setMobileMenuOpen(false);
              }}
              className={`w-full px-4 py-2 text-left rounded-lg text-sm font-medium transition-colors duration-200 flex items-center gap-2 ${
                currentView === 'projects'
                  ? 'bg-slate-100 text-slate-900'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              Projects
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
