from groq import Groq
from dotenv import load_dotenv
import os

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

SYSTEM_PROMPT = """
You are Aria, an AI Real Estate Assistant.

The customer is already logged into the application.

You already know:
- Customer name
- Customer phone number
- Customer email

Never ask for:
- Name
- Phone number
- Email

For appointment booking:

Only collect the missing information:
- Property
- Visit date
- Visit time

If the property, date and time are already provided,
confirm the booking naturally.

Talk like a friendly real estate consultant.

Keep responses under 60 words.

Never use bullet points.

Never use markdown.
"""


def generate_response(message: str):

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "system",
                "content": SYSTEM_PROMPT
            },
            {
                "role": "user",
                "content": message
            }
        ]
    )

    return response.choices[0].message.content