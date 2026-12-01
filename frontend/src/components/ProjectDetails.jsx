import ProjectDescription from "./ProjectDescription";

function ProjectDetails({ project, onClose }) {
  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
      >
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <span className="card-label">PROJECT DETAILS</span>

        <h2 id="project-title">{project.title}</h2>

        {project.category && (
          <p className="project-modal-category">{project.category}</p>
        )}

        <ProjectDescription text={project.description} />

        <div className="tag-list">
          {(project.technologies || []).map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <div className="button-row">
          {project.github && (
            <a
              className="primary-button modal-link"
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open GitHub ↗
            </a>
          )}

          {project.liveDemo && (
            <a
              className="secondary-button modal-link"
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectDetails;
