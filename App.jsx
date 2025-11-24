import { useState } from "react";

function App() {
  const [valor, setValor] = useState(0);
  const [incremento, setIncremento] = useState(1);

  const handleSomar = () => {
    setValor(valor + Number(incremento));
  };

  const handleSubtrair = () => {
    setValor(valor - Number(incremento));
  };

  const handleZerar = () => {
    setValor(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Contador Personalizado</h1>

      <p style={{ fontSize: "24px" }}>
        Valor atual: <strong>{valor}</strong>
      </p>

      <div style={{ marginBottom: "20px" }}>
        <label>
          Incremento:{" "}
          <input
            type="number"
            value={incremento}
            onChange={(e) => setIncremento(e.target.value)}
            style={{ padding: "6px", width: "80px" }}
          />
        </label>
      </div>

      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <button onClick={handleSomar} style={btnStyle}>
          Somar
        </button>

        <button onClick={handleSubtrair} style={btnStyle}>
          Subtrair
        </button>

        <button onClick={handleZerar} style={btnStyle}>
          Zerar
        </button>
      </div>
    </div>
  );
}

const btnStyle = {
  padding: "10px 20px",
  fontSize: "16px",
  cursor: "pointer",
};

export default App;