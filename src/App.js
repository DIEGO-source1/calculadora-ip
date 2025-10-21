import React, { useState } from "react";
import FormularioIP from "./components/FormularioIP";
import Resultados from "./components/Resultados";
import './App.css';
import { calcularIPCompletamente, consolidarSupernet } from "./utils/ipUtils";

function App() {
  const [resultados, setResultados] = useState(null);
  const [error, setError] = useState(null);
  const [supernetResult, setSupernetResult] = useState(null);

  const handleCalcular = (ip, mascara) => {
    try {
      setError(null);
      const r = calcularIPCompletamente(ip, mascara);
      setResultados(r);
    } catch (e) {
      setError(e.message || "Error inesperado");
      setResultados(null);
    }
  };

  const handleSupernet = (listString) => {
    try {
      setError(null);
      const arr = listString.split(/[,\n;]/).map(s => s.trim()).filter(Boolean);
      const s = consolidarSupernet(arr);
      setSupernetResult(s);
    } catch(e) {
      setError(e.message || "Error en superneteo");
      setSupernetResult(null);
    }
  };

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Calculadora IP</h1>
        <p className="subtitle">Subneteo y Superneteo</p>
      </header>
      <main className="container">
        <FormularioIP onSubmit={handleCalcular} onSupernet={handleSupernet} />
        {error && <div className="error-card">{error}</div>}
        <Resultados resultados={resultados} supernetResult={supernetResult} />
      </main>
      <footer className="app-footer">
        <small>Proyecto entregable — Incluye tests y guía de diseño</small>
      </footer>
    </div>
  );
}

export default App;
