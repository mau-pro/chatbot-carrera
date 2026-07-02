from groq import Groq
from config import GROQ_API_KEY, MODELO_IA, SYSTEM_PROMPT

client = Groq(api_key=GROQ_API_KEY)

def obtener_respuesta(contexto: str, pregunta: str) -> str:
    respuesta = client.chat.completions.create(
        model=MODELO_IA,
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {
                "role": "user",
                "content": f"INFORMACIÓN:\n{contexto}\n\nPREGUNTA: {pregunta}"
            }
        ]
    )
    return respuesta.choices[0].message.content