import SectionHeading from "./SectionHeading";

function Service({ icon, title, text }) {
  return (
    <article className="mini-card service-card">
      <div className="card-icon">{icon}</div>

      <h3>{title}</h3>

      <p>{text}</p>

      <span className="service-arrow">↗</span>
    </article>
  );
}

function ServicesSection() {
  return (
    <section className="panel active">
      <SectionHeading
        title="Services"
        subtitle="Areas where I can build, improve or maintain web experiences."
      />

      <div className="card-grid service-grid">
        <Service
          icon="🌐"
          title="Web Development"
          text="Responsive websites using HTML, CSS, JavaScript and React."
        />

        <Service
          icon="🎨"
          title="UI Development"
          text="Clean, modern interfaces with attention to spacing, responsiveness and usability."
        />

        <Service
          icon="⚡"
          title="Frontend Development"
          text="Interactive React interfaces with reusable components and state-driven UI."
        />

        <Service
          icon="🔧"
          title="Website Maintenance"
          text="Fix UI bugs, improve layouts, update content and refine existing websites."
        />
      </div>
    </section>
  );
}

export default ServicesSection;
