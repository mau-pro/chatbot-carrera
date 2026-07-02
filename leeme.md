# Chatbot Universitario UATF

Chatbot RAG para consulta de docentes, materias y grupos.

## Requisitos
- Python 3.11
- Node.js 22

## Instalación Backend
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt

## Configuración
Crea un archivo .env dentro de backend/ con:
GROQ_API_KEY=tu_api_key_aqui

## Indexar datos
python indexar.py

## Correr Backend
uvicorn main:app --reload

## Instalación Frontend
cd frontend
npm install
npm run dev