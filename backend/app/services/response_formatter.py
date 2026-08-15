import re


def clean_for_voice(text: str):

    # Remove emojis
    text = re.sub(
        r'[\U00010000-\U0010ffff]',
        '',
        text
    )

    # Remove common symbols
    symbols = [
        "📅",
        "🕒",
        "🏠",
        "📍",
        "💰",
        "🛏️",
        "📐",
        "🏗️",
        "⭐",
        "✅",
        "❌",
        "👉",
        "😊",
        "🎉"
    ]

    for symbol in symbols:
        text = text.replace(symbol, "")

    return text.strip()