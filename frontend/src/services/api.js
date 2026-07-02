const API_URL = "http://127.0.0.1:8000";

export async function enviarMensaje(mensaje) {
  const response = await fetch(`${API_URL}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mensaje }),
  });

  if (!response.ok) {
    throw new Error("Error al conectar con el servidor");
  }

  const data = await response.json();
  return data.respuesta;
}