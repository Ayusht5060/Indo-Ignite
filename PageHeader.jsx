
function PageHeader({ tag, title, description }) {
  return (
    <section style={{
      background: "#101D2B",
      color: "white",
      padding: "85px 5%",
      textAlign: "center"
    }}>
      <span style={{
        color: "#49B9EA",
        letterSpacing: "2px",
        fontSize: "12px",
        fontWeight: "bold"
      }}>
        {tag}
      </span>

      <h1 style={{
        fontSize: "clamp(32px, 5vw, 48px)",
        margin: "20px 0"
      }}>
        {title}
      </h1>

      <p style={{
        maxWidth: "650px",
        margin: "auto",
        color: "#AFC1D0",
        lineHeight: "1.8"
      }}>
        {description}
      </p>
    </section>
  );
}

export default PageHeader;
