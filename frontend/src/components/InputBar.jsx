import { useState } from "react";
import "../styles/InputBar.css";

export default function InputBar({ onEnviar, onLimpiar, deshabilitado }) {
  const [texto, setTexto] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!texto.trim() || deshabilitado) return;
    onEnviar(texto);
    setTexto("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  }

  return (
    <div className="inputbar-wrapper">
      <div className="inputbar-container">
        <textarea
          className="inputbar-textarea"
          placeholder="Escribe tu pregunta..."
          value={texto}
          onChange={e => setTexto(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={deshabilitado}
          rows={1}
        />
        <div className="inputbar-acciones">
          <button
            className="btn-limpiar"
            onClick={onLimpiar}
            title="Limpiar conversación"
          >
            🗑️
          </button>
          <button
            className="btn-enviar"
            onClick={handleSubmit}
            disabled={deshabilitado || !texto.trim()}
          >
            {deshabilitado ? "..." : "Enviar"}
          </button>
        </div>
      </div>
      <p className="inputbar-hint">Enter para enviar · Shift+Enter nueva línea</p>
    </div>
  );
}