import SocialLinks from "./SocialLinks";

function HomeSection({ typedText, projectCount, onNavigate }) {
  return (
    <section className="panel active home-panel">
      <div className="sec-info">
        <span className="eyebrow">WELCOME TO MY DIGITAL SPACE</span>

        <h1>AKASH P</h1>

        <h2>
          I am{" "}
          <span className="typing-target">{typedText}</span>
        </h2>

        <p>
          A passionate BCA student turning ideas into real-world
          applications through code. Learning, building and growing one
          project at a time.
        </p>

        <div className="button-row">
          <a
            href="file:///C:/Users/acer/Downloads/AKASH%20P.pdf"
            className="primary-button"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download resume↗
          </a>

          <button
            className="secondary-button"
            onClick={() => onNavigate("contact")}
          >
            Let's talk
          </button>

          <SocialLinks compact />
        </div>

        <div className="quick-stats">
          <div>
            <strong>{projectCount}+</strong>
            <span>Projects</span>
          </div>

          <div>
            <strong>4+</strong>
            <span>Core technologies</span>
          </div>

          <div>
            <strong>∞</strong>
            <span>Learning mindset</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeSection;
