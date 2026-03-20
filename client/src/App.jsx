import { useState, useEffect } from 'react';
import Board from './components/Board';
import Dashboard from './components/Dashboard';
import SprintsList from './components/SprintsList';
import EpicsList from './components/EpicsList';
import ProjectSelector from './components/ProjectSelector';

function App() {
  const [projects, setProjects] = useState([]);
  const [activeProject, setActiveProject] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [newProjectName, setNewProjectName] = useState('');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects');
      const data = await res.json();
      setProjects(data);
      if (data.length > 0 && !activeProject) {
        setActiveProject(data[0].id);
      }
    } catch (error) {
      console.error('Failed to fetch projects:', error);
    }
  };

  const handleCreateProject = async () => {
    if (!newProjectName.trim()) return;

    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newProjectName })
      });
      const project = await res.json();
      setProjects([project, ...projects]);
      setActiveProject(project.id);
      setNewProjectName('');
    } catch (error) {
      console.error('Failed to create project:', error);
    }
  };

  const handleDeleteProject = async (id) => {
    if (!confirm('Delete this project?')) return;

    try {
      await fetch(`/api/projects/${id}`, { method: 'DELETE' });
      const updated = projects.filter(p => p.id !== id);
      setProjects(updated);
      if (activeProject === id) {
        setActiveProject(updated.length > 0 ? updated[0].id : null);
      }
    } catch (error) {
      console.error('Failed to delete project:', error);
    }
  };

  return (
    <div className="app">
      <div className="header">
        <h1>Project Tracker</h1>
        <ProjectSelector
          projects={projects}
          activeProject={activeProject}
          onSelectProject={setActiveProject}
          onDeleteProject={handleDeleteProject}
          newProjectName={newProjectName}
          onNewProjectNameChange={setNewProjectName}
          onCreateProject={handleCreateProject}
        />
      </div>

      {activeProject ? (
        <>
          <nav className="navigation">
            <button
              className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              📊 Dashboard
            </button>
            <button
              className={`nav-tab ${activeTab === 'sprints' ? 'active' : ''}`}
              onClick={() => setActiveTab('sprints')}
            >
              🏃 Sprints
            </button>
            <button
              className={`nav-tab ${activeTab === 'epics' ? 'active' : ''}`}
              onClick={() => setActiveTab('epics')}
            >
              🎯 Epics
            </button>
            <button
              className={`nav-tab ${activeTab === 'kanban' ? 'active' : ''}`}
              onClick={() => setActiveTab('kanban')}
            >
              📋 Kanban
            </button>
          </nav>

          <div className="content">
            {activeTab === 'dashboard' && <Dashboard projectId={activeProject} />}
            {activeTab === 'sprints' && <SprintsList projectId={activeProject} />}
            {activeTab === 'epics' && <EpicsList projectId={activeProject} />}
            {activeTab === 'kanban' && <Board projectId={activeProject} />}
          </div>
        </>
      ) : (
        <div className="empty-state">
          <p>Create a project to get started</p>
        </div>
      )}
    </div>
  );
}

export default App;
