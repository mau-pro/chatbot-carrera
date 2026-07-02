import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import { useChat } from "./hooks/useChat";
import "./styles/index.css";

export default function App() {
  const {
    chats, chatActivo, chatActual,
    escribiendo, nuevoChat, limpiarChat,
    eliminarChat, setChatActivo, enviar
  } = useChat();

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar
        chats={chats}
        chatActivo={chatActivo}
        onNuevoChat={nuevoChat}
        onSeleccionar={setChatActivo}
        onEliminar={eliminarChat}
      />
      <ChatWindow
        chat={chatActual}
        escribiendo={escribiendo}
        onEnviar={enviar}
        onLimpiar={limpiarChat}
      />
    </div>
  );
}