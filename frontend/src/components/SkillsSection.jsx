import SectionHeading from "./SectionHeading";

const skills = [
  { name: "HTML", level: 50, group: "Frontend" },
  { name: "CSS", level: 50, group: "Frontend" },
  { name: "JavaScript", level: 40, group: "Frontend" },
  { name: "React", level: 40, group: "Frontend" },
  { name: "Node.js", level: 35, group: "Backend" },
  { name: "Express.js", level: 35, group: "Backend" },
  { name: "MongoDB", level: 45, group: "Database" },
  { name: "Git & GitHub", level: 50, group: "Tools" }
];

function SkillsSection({ onNavigate }) {
  return (
    <section className="panel active">
      <SectionHeading
        title="Skills"
        subtitle="Technologies I am learning and using in projects."
      />

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-head">
              <strong>{skill.name}</strong>
              <span>{skill.group}</span>
            </div>

            <div className="skill-track">
              <span style={{ width: `${skill.level}%` }} />
            </div>

            <small>{skill.level}% learning progress</small>
          </div>
        ))}
      </div>

      <div className="learning-card">
        <div>
          <span className="card-label">CURRENT ROADMAP</span>

          <h3>React → Node.js → MongoDB → Full Stack Projects</h3>
        </div>

        <button
          className="secondary-button"
          onClick={() => onNavigate("projects")}
        >
          See projects
        </button>
      </div>
    </section>
  );
}

export default SkillsSection;
