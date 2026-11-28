import { useState } from "react";
import PageLayout from "../../components/PageLayout.jsx";

export default function Screen1() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleSum = (e) => {
    e.preventDefault();
    if (a.trim() === "" || b.trim() === "" || isNaN(a) || isNaN(b)) {
      setError("Ingresa dos números válidos");
      setResult(null);
      return;
    }
    setError("");
    setResult(Number(a) + Number(b));
  };

  const handleReset = () => {
    setA("");
    setB("");
    setResult(null);
    setError("");
  };

  const getInputStyle = () => ({
    width: "100%",
    padding: "0.6rem 0.75rem",
    borderRadius: "8px",
    border: error ? "1px solid #dc2626" : "1px solid #cbd5e1",
    fontSize: "1rem",
    boxSizing: "border-box",
  });

  return (
    <PageLayout title="Suma">
      <form
        onSubmit={handleSum}
        className="app-card"
        style={{
          maxWidth: "420px",
          margin: "1.5rem auto",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
        noValidate
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
          <label htmlFor="a" style={{ fontSize: "0.9rem", fontWeight: 500 }}>
            Primer número
          </label>
          <input
            id="a"
            type="number"
            value={a}
            onChange={(e) => setA(e.target.value)}
            style={getInputStyle()}
            placeholder="0"
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
          <label htmlFor="b" style={{ fontSize: "0.9rem", fontWeight: 500 }}>
            Segundo número
          </label>
          <input
            id="b"
            type="number"
            value={b}
            onChange={(e) => setB(e.target.value)}
            style={getInputStyle()}
            placeholder="0"
          />
        </div>

        {error && (
          <p style={{ margin: 0, fontSize: "0.875rem", color: "#dc2626" }}>
            {error}
          </p>
        )}

        <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.25rem" }}>
          <button
            type="submit"
            className="btn-accent"
            style={{ flex: 1, padding: "0.65rem 1rem" }}
          >
            Sumar
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="btn-danger"
            style={{ flex: 1, padding: "0.65rem 1rem" }}
          >
            Reset
          </button>
        </div>

        {result !== null && (
          <div
            style={{
              marginTop: "0.25rem",
              borderRadius: "10px",
              border: "1px solid #cbd5e1",
              backgroundColor: "#f8fafc",
              padding: "0.9rem 1rem",
              textAlign: "center",
              fontSize: "1.25rem",
              fontWeight: 600,
              color: "#0f172a",
            }}
          >
            Resultado: {result}
          </div>
        )}
      </form>
    </PageLayout>
  );
}