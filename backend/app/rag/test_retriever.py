from app.rag.retriever import retrieve

docs = retrieve(
    "Does Prestige High Fields have a swimming pool?"
)

for doc in docs:
    print("=" * 50)
    print(doc.page_content)