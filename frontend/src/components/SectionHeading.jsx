function SectionHeading({ title, subtitle }) {
  return (
    <>
      <h2
        className="section-title"
        style={subtitle ? undefined : { marginBottom: 30 }}
      >
        {title}
      </h2>

      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </>
  );
}

export default SectionHeading;
