from services.csv_service import buscar_en_csv, buscar_por_semestre
from services.vector_service import cargar_base_vectorial

PALABRAS_IGNORAR = {
    "QUIEN", "CUALES", "CUANTOS", "DICTA", "TIENE", "MATERIA",
    "DOCENTE", "MATERIAS", "GRUPO", "SEMESTRE", "LISTA",
    "CUANTAS", "HAY", "SON", "PARA", "TODAS", "DAME"
}

NUMEROS_TEXTO = {
    "PRIMER": 1, "PRIMERO": 1, "SEGUNDO": 2, "TERCERO": 3,
    "CUARTO": 4, "QUINTO": 5, "SEXTO": 6, "SEPTIMO": 6,
    "OCTAVO": 8, "NOVENO": 9
}

def detectar_semestre(palabras):
    for i, palabra in enumerate(palabras):
        if palabra in ["SEMESTRE", "SEMESTER"] and i + 1 < len(palabras):
            try:
                return int(palabras[i + 1])
            except:
                pass
        if palabra in NUMEROS_TEXTO:
            return NUMEROS_TEXTO[palabra]
    return None

def buscar_contexto(pregunta: str, k: int = 20):
    pregunta_upper = pregunta.upper()
    palabras = pregunta_upper.split()

    # Búsqueda por semestre
    es_semestre = any(p in pregunta_upper for p in ["SEMESTRE", "SEMESTER"])
    if es_semestre:
        numero = detectar_semestre(palabras)
        if numero:
            resultados = buscar_por_semestre(numero)
            if resultados:
                return "\n".join(resultados)

    # Búsqueda por palabras clave
    palabras_clave = [
        p for p in palabras
        if len(p) > 4 and p not in PALABRAS_IGNORAR
    ]

    resultados = []
    for palabra in palabras_clave:
        encontrados = buscar_en_csv(palabra)
        for r in encontrados:
            if r not in resultados:
                resultados.append(r)

    if resultados:
        return "\n".join(resultados)

    # Fallback vectorial
    db = cargar_base_vectorial()
    docs = db.similarity_search(pregunta, k=k)
    return "\n".join([doc.page_content for doc in docs])