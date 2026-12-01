import ProjectDescription from "./ProjectDescription";

function ProjectCard({ project, index, onViewDetails }) {
  return (
    <article className="mini-card project-card">
      <div className="card-icon">
        {project.image ? (
          <img
            src={project.image}
            alt=""
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: "12px"
            }}
          />
        ) : project.featured ? (
          "★"
        ) : (
          "⌘"
        )}
      </div>

      <div className="project-meta">
        <span>{project.category || "Web Development"}</span>
        <span>{String(index + 1).padStart(2, "0")}</span>
      </div>

      <h3>{project.title}</h3>

      <div className="project-desc">
        <ProjectDescription text={project.description} />
      </div>

      <div className="tag-list">
        {(project.technologies || []).slice(0, 4).map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>

      <div className="card-actions">
        <button
          className="text-button"
          onClick={() => onViewDetails(project)}
        >
          View details →
        </button>

        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
