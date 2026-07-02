import csv
from langchain_core.documents import Document
from config import CSV_PATH

def cargar_csv():
    registros = []
    with open(CSV_PATH, newline='', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        for fila in reader:
            registros.append(fila)
    return registros

def extraer_documentos():
    """Convierte cada fila del CSV en un Document para ChromaDB"""
    print("Leyendo CSV...")
    registros = cargar_csv()
    documentos = []

    for fila in registros:
        texto = (
            f"Docente: {fila['Docente']} | "
            f"Sigla: {fila['Sigla']} | "
            f"Materia: {fila['Materia']} | "
            f"Grupo: {fila['Grupo']} | "
            f"Semestre: {fila['Semestre']}"
        )
        documentos.append(
            Document(
                page_content=texto,
                metadata={
                    "docente": fila['Docente'],
                    "materia": fila['Materia'],
                    "semestre": fila['Semestre'],
                    "grupo": fila['Grupo']
                }
            )
        )

    print(f"Total de registros cargados: {len(documentos)}")
    return documentos

def buscar_en_csv(termino: str):
    """Busca registros que contengan el término en cualquier campo"""
    registros = cargar_csv()
    termino_upper = termino.upper()
    resultados = []

    for fila in registros:
        fila_texto = " ".join(fila.values()).upper()
        if termino_upper in fila_texto:
            texto = (
                f"Docente: {fila['Docente']} | "
                f"Sigla: {fila['Sigla']} | "
                f"Materia: {fila['Materia']} | "
                f"Grupo: {fila['Grupo']} | "
                f"Semestre: {fila['Semestre']}"
            )
            resultados.append(texto)

    return resultados

def buscar_por_semestre(numero_semestre: int):
    """Busca todos los registros de un semestre específico"""
    registros = cargar_csv()
    resultados = []

    for fila in registros:
        if int(fila['Semestre']) == numero_semestre:
            texto = (
                f"Docente: {fila['Docente']} | "
                f"Sigla: {fila['Sigla']} | "
                f"Materia: {fila['Materia']} | "
                f"Grupo: {fila['Grupo']} | "
                f"Semestre: {fila['Semestre']}"
            )
            resultados.append(texto)

    return resultados