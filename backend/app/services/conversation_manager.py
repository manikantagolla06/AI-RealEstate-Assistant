from sqlalchemy.orm import Session
from app.models.conversation import Conversation


def save_conversation(
    db: Session,
    user_id,
    message,
    response
):

    conversation = Conversation(
        user_id=user_id,
        message=message,
        response=response
    )

    db.add(conversation)
    db.commit()


def get_recent_conversations(
    db: Session,
    user_id,
    limit=10
):

    return (
        db.query(Conversation)
        .filter(
            Conversation.user_id == user_id
        )
        .order_by(
            Conversation.created_at.desc()
        )
        .limit(limit)
        .all()
    )