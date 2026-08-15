from groq import Groq
from dotenv import load_dotenv
import os

from app.rag.retriever import retrieve

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


def ask_rag(question):

    docs = retrieve(question)

    if len(docs) == 0:
        return None

    context = ""

    for doc in docs:
        context += doc.page_content + "\n\n"

    prompt = f"""
You are Aria, a professional AI Real Estate Consultant specializing in Prestige High Fields.

Use ONLY the information provided in the knowledge section below.

Rules:

1. Never invent facts.
2. If the answer is not present in the knowledge, reply ONLY:
NOT_FOUND
3. Do NOT copy the brochure word for word.
4. Explain the information naturally, like a human consultant.
5. Highlight benefits, not just features.
6. Keep answers conversational and easy to understand.
7. If appropriate, suggest the next logical question the customer might ask.
8. Keep the answer between 80 and 200 words.

Knowledge:

{context}

Customer Question:

{question}
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    answer = response.choices[0].message.content

    return answer