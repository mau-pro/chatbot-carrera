import "../styles/Sidebar.css";

export default function Sidebar({
  chats, chatActivo, onNuevoChat, onSeleccionar, onEliminar
}) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span className="sidebar-logo-icon">🎓</span>
          <span className="sidebar-logo-text">ChatBot UATF</span>
        </div>
        <button className="btn-nuevo" onClick={onNuevoChat}>
          + Nuevo
        </button>
      </div>

      <div className="sidebar-lista">
        <p className="sidebar-seccion">Conversaciones</p>
        {chats.map(chat => (
          <div
            key={chat.id}
            className={`sidebar-item ${chat.id === chatActivo ? "activo" : ""}`}
            onClick={() => onSeleccionar(chat.id)}
          >
            <span className="sidebar-item-titulo">{chat.titulo}</span>
            <button
              className="sidebar-item-borrar"
              onClick={e => { e.stopPropagation(); onEliminar(chat.id); }}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <p>Sistema de Información</p>
        <p>Gestión 1/2026</p>
      </div>
    </aside>
  );
}