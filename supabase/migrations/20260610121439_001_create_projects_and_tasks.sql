-- Projects table
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'archived')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tasks table
CREATE TABLE tasks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  due_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- RLS Policies for projects (public access for demo purposes)
CREATE POLICY "select_projects" ON projects FOR SELECT
  USING (true);

CREATE POLICY "insert_projects" ON projects FOR INSERT
  WITH CHECK (true);

CREATE POLICY "update_projects" ON projects FOR UPDATE
  USING (true) WITH CHECK (true);

CREATE POLICY "delete_projects" ON projects FOR DELETE
  USING (true);

-- RLS Policies for tasks (public access for demo purposes)
CREATE POLICY "select_tasks" ON tasks FOR SELECT
  USING (true);

CREATE POLICY "insert_tasks" ON tasks FOR INSERT
  WITH CHECK (true);

CREATE POLICY "update_tasks" ON tasks FOR UPDATE
  USING (true) WITH CHECK (true);

CREATE POLICY "delete_tasks" ON tasks FOR DELETE
  USING (true);

-- Indexes for better query performance
CREATE INDEX idx_tasks_project_id ON tasks(project_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_projects_status ON projects(status);