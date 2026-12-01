// Renders a project description. A description with several lines
// (one point per line) is shown as a bullet list; a single line stays a paragraph.
function ProjectDescription({ text = "" }) {
  const lines = String(text)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length <= 1) {
    return <p>{text}</p>;
  }

  return (
    <ul className="project-points">
      {lines.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  );
}

export default ProjectDescription;
