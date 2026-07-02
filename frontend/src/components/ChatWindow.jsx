import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import InputBar from "./InputBar";
import "../styles/ChatWindow.css";

export default function ChatWindow({ chat, escribiendo, onEnviar, onLimpiar }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat?.mensajes, escribiendo]);

  if (!chat) return (
    <div className="chat-vacio">
      <p>Selecciona o crea una conversación</p>
    </div>
  );

  return (
    <div className="chat-window">
      <div className="chat-header">
        <h2 className="chat-titulo">{chat.titulo}</h2>
        <span className="chat-badge">🟢 En línea</span>
      </div>

      <div className="chat-mensajes">
        {chat.mensajes.length === 0 && (
          <div className="chat-bienvenida">
            <span className="chat-bienvenida-icono">🎓</span>
            <h3>¡Hola! Soy tu asistente universitario</h3>
            <p>Puedo ayudarte con información sobre docentes, materias y grupos.</p>
            <div className="chat-sugerencias">
              <button onClick={() => onEnviar("¿Quién dicta Dinámica de Sistemas?")}>
                ¿Quién dicta Dinámica de Sistemas?
              </button>
              <button onClick={() => onEnviar("¿Qué materias hay en el semestre 1?")}>
                ¿Qué materias hay en el semestre 1?
              </button>
              <button onClick={() => onEnviar("¿Quién es el director de carrera?")}>
                ¿Quién es el director de carrera?
              </button>
            </div>
          </div>
        )}

        {chat.mensajes.map((msg, i) => (
          <MessageBubble key={i} mensaje={msg} />
        ))}

        {escribiendo && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      <InputBar
        onEnviar={onEnviar}
        onLimpiar={onLimpiar}
        deshabilitado={escribiendo}
      />
    </div>
  );
}