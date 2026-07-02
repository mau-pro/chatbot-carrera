from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import SentenceTransformerEmbeddings
from config import CHROMA_DIR

def obtener_embeddings():
    return SentenceTransformerEmbeddings(model_name="all-MiniLM-L6-v2")

def crear_base_vectorial(documentos):
    print("Creando base vectorial...")
    embeddings = obtener_embeddings()
    db = Chroma.from_documents(
        documentos,
        embeddings,
        persist_directory=CHROMA_DIR
    )
    print("✅ Base vectorial creada!")
    return db

def cargar_base_vectorial():
    embeddings = obtener_embeddings()
    return Chroma(
        persist_directory=CHROMA_DIR,
        embedding_function=embeddings
    )