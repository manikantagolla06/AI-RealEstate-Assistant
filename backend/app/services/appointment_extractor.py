import os
import json
import re
from datetime import datetime
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


def extract_appointment(message, history=""):

    today = datetime.now().strftime("%Y-%m-%d")

    prompt = f"""
Today's date is {today}.

You are an appointment extraction AI.

Extract ONLY these three fields:

1. property
2. date
3. time

Rules:

- Use BOTH the conversation history and latest message.
- Convert relative dates (Tomorrow, Today, Next Monday, etc.) into YYYY-MM-DD.
- Preserve the time exactly as the user says it.
- If the user says "yes", "book it", "schedule it", use the property mentioned earlier.
- If a value is missing return null.
- Return ONLY a JSON object.
- Never explain.
- Never use markdown.
- Never wrap the response in ```.

Conversation History:
{history}

Latest Message:
{message}

Expected JSON:

{{
  "property": null,
  "date": null,
  "time": null
}}
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "system",
                "content": "You are a JSON generator. Reply ONLY with valid JSON."
            },
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    content = response.choices[0].message.content.strip()

    print("\n========== RAW LLM OUTPUT ==========")
    print(content)
    print("====================================\n")

    content = content.replace("```json", "")
    content = content.replace("```", "").strip()

    try:

        start = content.find("{")
        end = content.rfind("}") + 1

        if start != -1 and end != -1:
            content = content[start:end]

        data = json.loads(content)

        return {
            "property": data.get("property"),
            "date": data.get("date"),
            "time": data.get("time")
        }

    except Exception as e:

        print("JSON ERROR:", e)
        print(content)

        return {
            "property": None,
            "date": None,
            "time": None
        }