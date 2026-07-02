from fastapi import APIRouter
from pydantic import BaseModel
from rag import buscar_contexto
from chat import obtener_respuesta

router = APIRouter()

class Pregunta(BaseModel):
    mensaje: str

@router.post("/chat")
async def chat(pregunta: Pregunta):
    contexto = buscar_contexto(pregunta.mensaje)
    respuesta = obtener_respuesta(contexto, pregunta.mensaje)
    return {"respuesta": respuesta}

@router.get("/debug")
async def debug(pregunta: str):
    contexto = buscar_contexto(pregunta)
    return {"contexto": contexto}