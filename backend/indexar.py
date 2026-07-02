from services.csv_service import extraer_documentos
from services.vector_service import crear_base_vectorial

if __name__ == "__main__":
    print("Iniciando indexación desde CSV...")
    documentos = extraer_documentos()
    crear_base_vectorial(documentos)
    print("¡Listo! Ya puedes usar el chatbot.")