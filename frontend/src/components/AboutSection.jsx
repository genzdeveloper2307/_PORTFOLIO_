import SectionHeading from "./SectionHeading";

function InfoRow({ icon, title, value }) {
  return (
    <div className="info-row">
      <span className="info-icon">{icon}</span>

      <div>
        <strong>{title}</strong>
        <span>{value}</span>
      </div>
    </div>
  );
}

function AboutSection() {
  return (
    <section className="panel active">
      <SectionHeading
        title="About Me"
        subtitle="A quick snapshot of my journey and current focus."
      />

      <div className="about-layout">
        <div className="about-list">
          <InfoRow icon="🎓" title="Education" value="Final year BCA student" />
          <InfoRow icon="📍" title="Location" value="India" />
          <InfoRow
            icon="💻"
            title="Career focus"
            value="Web / Full Stack Development"
          />
          <InfoRow
            icon="🌱"
            title="Currently learning"
            value="React, Node.js & MongoDB"
          />
          <InfoRow
            icon="🚀"
            title="Goal"
            value="Build useful, user-friendly web applications"
          />
        </div>

        <div className="glass-card about-note">
          <span className="card-label">MY APPROACH</span>

          <h3>Learn → Build → Test → Improve</h3>

          <p>
            I enjoy learning by building practical projects. My current focus
            is strengthening frontend development while connecting it with
            Node.js, Express and MongoDB.
          </p>

          <div className="availability">
            <span />
            Open to learning opportunities
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
