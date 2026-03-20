function ProjectSelector({
  projects,
  activeProject,
  onSelectProject,
  onDeleteProject,
  newProjectName,
  onNewProjectNameChange,
  onCreateProject
}) {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      onCreateProject();
    }
  };

  return (
    <div className="project-selector">
      {projects.map(project => (
        <div key={project.id} style={{ position: 'relative', display: 'inline-block' }}>
          <button
            className={`project-btn ${activeProject === project.id ? 'active' : ''}`}
            onClick={() => onSelectProject(project.id)}
          >
            {project.name}
          </button>
          {activeProject === project.id && (
            <button
              style={{
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                background: '#e53e3e',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 'bold'
              }}
              onClick={() => onDeleteProject(project.id)}
              title="Delete project"
            >
              ✕
            </button>
          )}
        </div>
      ))}

      <div className="add-project-form">
        <input
          type="text"
          placeholder="New project..."
          value={newProjectName}
          onChange={(e) => onNewProjectNameChange(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button onClick={onCreateProject}>+ Add</button>
      </div>
    </div>
  );
}

export default ProjectSelector;
