import { useState } from "react";
import { enviarMensaje } from "../services/api";

export function useChat() {
  const [chats, setChats] = useState([
    { id: 1, titulo: "Nueva conversación", mensajes: [] }
  ]);
  const [chatActivo, setChatActivo] = useState(1);
  const [escribiendo, setEscribiendo] = useState(false);

  const chatActual = chats.find(c => c.id === chatActivo);

  function nuevoChat() {
    const id = Date.now();
    setChats(prev => [
      ...prev,
      { id, titulo: "Nueva conversación", mensajes: [] }
    ]);
    setChatActivo(id);
  }

  function limpiarChat() {
    setChats(prev =>
      prev.map(c =>
        c.id === chatActivo ? { ...c, mensajes: [] } : c
      )
    );
  }

  function eliminarChat(id) {
    const restantes = chats.filter(c => c.id !== id);
    setChats(restantes);
    if (chatActivo === id) {
      setChatActivo(restantes[0]?.id || null);
    }
  }

  async function enviar(texto) {
    if (!texto.trim() || escribiendo) return;

    const mensajeUsuario = { rol: "usuario", texto };

    setChats(prev =>
      prev.map(c =>
        c.id === chatActivo
          ? {
              ...c,
              titulo: c.mensajes.length === 0 ? texto.slice(0, 30) : c.titulo,
              mensajes: [...c.mensajes, mensajeUsuario]
            }
          : c
      )
    );

    setEscribiendo(true);

    try {
      const respuesta = await enviarMensaje(texto);
      const mensajeBot = { rol: "bot", texto: respuesta };

      setChats(prev =>
        prev.map(c =>
          c.id === chatActivo
            ? { ...c, mensajes: [...c.mensajes, mensajeBot] }
            : c
        )
      );
    } catch {
      const mensajeError = {
        rol: "bot",
        texto: "❌ Error al conectar con el servidor."
      };
      setChats(prev =>
        prev.map(c =>
          c.id === chatActivo
            ? { ...c, mensajes: [...c.mensajes, mensajeError] }
            : c
        )
      );
    } finally {
      setEscribiendo(false);
    }
  }

  return {
    chats,
    chatActivo,
    chatActual,
    escribiendo,
    nuevoChat,
    limpiarChat,
    eliminarChat,
    setChatActivo,
    enviar
  };
}