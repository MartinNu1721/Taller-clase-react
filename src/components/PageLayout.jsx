import { Link } from "react-router-dom";

export default function PageLayout({ title, children }) {
  return (
    <div style={{ maxWidth: "720px", margin: "2rem auto", padding: "0 1rem" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1.5rem",
        }}
      >
        <h2 style={{ margin: 0 }}>{title || "Herramienta"}</h2>
        <Link
          to="/menu"
          style={{
            padding: "0.4rem 0.8rem",
            border: "1px solid #cbd5e1",
            borderRadius: "6px",
            textDecoration: "none",
            color: "inherit",
          }}
        >
          Volver al Menú
        </Link>
      </div>
      <div>{children}</div>
    </div>
  );
}