import "../styles/MessageBubble.css";

export default function MessageBubble({ mensaje }) {
  const esBot = mensaje.rol === "bot";
  return (
    <div className={`mensaje-wrapper ${esBot ? "bot" : "usuario"}`}>
      <div className={`mensaje-burbuja ${esBot ? "bot" : "usuario"}`}>
        {esBot && <span className="mensaje-icono">🎓</span>}
        <p className="mensaje-texto">{mensaje.texto}</p>
      </div>
    </div>
  );
}