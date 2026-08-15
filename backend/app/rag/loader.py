from pathlib import Path

from langchain_community.document_loaders import PyPDFLoader
from langchain_core.documents import Document
from langchain_text_splitters import RecursiveCharacterTextSplitter


def load_documents(folder_path):

    documents = []

    folder = Path(folder_path)

    # ------------------------
    # Load PDF Files
    # ------------------------

    for pdf in folder.glob("*.pdf"):

        loader = PyPDFLoader(str(pdf))

        documents.extend(loader.load())

    # ------------------------
    # Load Markdown Files
    # ------------------------

    for md in folder.glob("*.md"):

        with open(md, "r", encoding="utf-8") as f:

            text = f.read()

        documents.append(

            Document(

                page_content=text,

                metadata={
                    "source": md.name
                }

            )

        )

    # ------------------------
    # Split Documents
    # ------------------------

    splitter = RecursiveCharacterTextSplitter(

        chunk_size=1000,

        chunk_overlap=200

    )

    chunks = splitter.split_documents(documents)

    return chunks