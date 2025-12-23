export default function Section({ title, subtitle, p, image, children }) {
  return (
    <section style={{ padding: "25px", textAlign: "center" }}>
      <h2>{title}</h2>
      <p>{subtitle}</p>
      <p>{p}</p>
      <p>{image}</p>
      <div>{children}</div>
    </section>
  );
}

