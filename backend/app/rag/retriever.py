from pathlib import Path

from langchain_community.vectorstores import FAISS

from app.rag.embeddings import get_embeddings


BASE_DIR = Path(__file__).resolve().parents[2]

VECTOR_DB = BASE_DIR / "vector_db"

embeddings = get_embeddings()

db = FAISS.load_local(
    str(VECTOR_DB),
    embeddings,
    allow_dangerous_deserialization=True
)


def retrieve(query, k=5, threshold=0.75):

    docs_with_scores = db.similarity_search_with_score(
        query,
        k=10
    )

    results = []

    for doc, score in docs_with_scores:

        print("--------------------------------")
        print("Score:", score)
        print("Source:", doc.metadata)
        print("--------------------------------")

        # Lower score = Better match
        if score < threshold:

            results.append(doc)

    if not results:

        results = [
            doc
            for doc, score in docs_with_scores[:3]
        ]

    return results