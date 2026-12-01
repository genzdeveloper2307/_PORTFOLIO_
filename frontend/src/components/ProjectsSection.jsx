import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";

function ProjectsSection({ projects, loading, onSelectProject }) {
  return (
    <section className="panel active">
      <SectionHeading title="Portfolio" />

      {loading ? (
        <div className="glass-card about-note">
          <span className="card-label">LOADING PROJECTS</span>

          <p>Fetching active projects from the backend...</p>
        </div>
      ) : projects.length === 0 ? (
        <div className="glass-card about-note">
          <span className="card-label">NO PROJECTS</span>

          <p>No active projects available.</p>
        </div>
      ) : (
        <div className="card-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project._id || project.id}
              project={project}
              index={index}
              onViewDetails={onSelectProject}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProjectsSection;
