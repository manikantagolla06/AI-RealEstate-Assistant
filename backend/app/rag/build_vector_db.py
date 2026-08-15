from pathlib import Path

from langchain_community.vectorstores import FAISS

from app.rag.loader import load_documents
from app.rag.embeddings import get_embeddings

BASE_DIR = Path(__file__).resolve().parents[2]

KNOWLEDGE_PATH = (
    BASE_DIR
    / "knowledge_base"
    / "prestige_high_fields"
)

VECTOR_PATH = BASE_DIR / "vector_db"

print(f"Loading documents from: {KNOWLEDGE_PATH}")

chunks = load_documents(str(KNOWLEDGE_PATH))

print(f"Loaded {len(chunks)} chunks")

embeddings = get_embeddings()

db = FAISS.from_documents(
    chunks,
    embeddings
)

db.save_local(str(VECTOR_PATH))

print("✅ Vector Database Created Successfully!")