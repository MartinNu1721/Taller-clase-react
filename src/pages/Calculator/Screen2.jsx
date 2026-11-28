import { useState } from "react";
import PageLayout from "../../components/PageLayout.jsx";

const rows = [
  ["C", "DEL", "/", "*"],
  ["7", "8", "9", "-"],
  ["4", "5", "6", "+"],
  ["1", "2", "3", "="],
  ["0", "."],
];

const operators = ["+", "-", "*", "/"];

function calculate(a, b, op) {
  const x = parseFloat(a);
  const y = parseFloat(b);
  if (op === "+") return x + y;
  if (op === "-") return x - y;
  if (op === "*") return x * y;
  if (op === "/") return y === 0 ? "Error" : x / y;
  return y;
}

const format = (n) =>
  n === "Error" ? n : String(parseFloat(Number(n).toFixed(10)));

export default function Screen2() {
  const [display, setDisplay] = useState("0");
  const [prev, setPrev] = useState(null);
  const [op, setOp] = useState(null);
  const [overwrite, setOverwrite] = useState(false);

  const clearAll = () => {
    setDisplay("0");
    setPrev(null);
    setOp(null);
    setOverwrite(false);
  };

  const handlePress = (key) => {
    if (key === "C") return clearAll();

    if (key === "DEL") {
      if (overwrite || display === "Error") return setDisplay("0");
      return setDisplay(display.length > 1 ? display.slice(0, -1) : "0");
    }

    if (operators.includes(key)) {
      if (display === "Error") return;
      if (prev !== null && op && !overwrite) {
        const res = format(calculate(prev, display, op));
        setDisplay(res);
        setPrev(res === "Error" ? null : res);
      } else {
        setPrev(display);
      }
      setOp(key);
      return setOverwrite(true);
    }

    if (key === "=") {
      if (prev === null || !op) return;
      const res = format(calculate(prev, display, op));
      setDisplay(res);
      setPrev(null);
      setOp(null);
      return setOverwrite(true);
    }

    // digits and decimal point
    if (key === ".") {
      if (overwrite || display === "Error") {
        setDisplay("0.");
        return setOverwrite(false);
      }
      if (display.includes(".")) return;
      return setDisplay(display + ".");
    }

    if (overwrite || display === "0" || display === "Error") {
      setDisplay(key);
      setOverwrite(false);
    } else {
      setDisplay(display + key);
    }
  };

  const styleFor = (key) => {
    if (key === "=") return "btn-accent";
    if (key === "C" || key === "DEL") return "btn-danger";
    if (operators.includes(key)) return "btn-primary";
    return "btn-secondary";
  };

  return (
    <PageLayout title="Calculadora">
      <div
        className="app-card"
        style={{
          maxWidth: "360px",
          margin: "1.5rem auto",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        <div
          style={{
            borderRadius: "10px",
            border: "1px solid #cbd5e1",
            backgroundColor: "#f8fafc",
            padding: "0.9rem 1rem",
            textAlign: "right",
          }}
        >
          <div
            style={{
              minHeight: "1.25rem",
              fontSize: "0.875rem",
              color: "#64748b",
            }}
          >
            {prev !== null && op ? `${prev} ${op}` : ""}
          </div>
          <div
            style={{
              fontSize: "2rem",
              fontWeight: 600,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              color: "#0f172a",
            }}
          >
            {display}
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "0.5rem",
          }}
        >
          {rows.flat().map((key) => {
            const isWide = key === "0" || key === ".";
            return (
              <button
                key={key}
                type="button"
                onClick={() => handlePress(key)}
                className={styleFor(key)}
                style={{
                  padding: "0.75rem 0.5rem",
                  fontSize: "1.1rem",
                  fontWeight: 500,
                  gridColumn: isWide ? "span 2" : "span 1",
                }}
              >
                {key}
              </button>
            );
          })}
        </div>
      </div>
    </PageLayout>
  );
}