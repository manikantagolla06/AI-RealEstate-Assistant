# 🏠 AI Real Estate Assistant

An AI-powered Real Estate Assistant built using Next.js, FastAPI, PostgreSQL and Groq AI.

---

## Features

- AI Property Recommendations
- Voice AI Assistant
- Property Search
- Favorites
- Appointment Booking
- Admin Dashboard
- Lead Management
- User Profile
- Authentication

---

## Tech Stack

Frontend
- Next.js
- React
- Tailwind CSS

Backend
- FastAPI
- PostgreSQL
- SQLAlchemy

AI
- Groq Llama 3.3

Voice
- Twilio

---

## Installation

### Clone

```bash
git clone https://github.com/manikantagolla06/AI-RealEstate-Assistant.git
```

### Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn main:app --reload
```

Create

```
backend/.env
```

```
DATABASE_URL=

GROQ_API_KEY=

TWILIO_ACCOUNT_SID=

TWILIO_AUTH_TOKEN=

TWILIO_PHONE_NUMBER=
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Create

```
frontend/.env.local
```

```
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

---

<<<<<<< HEAD
Developed by **Manikanta Kiran**
=======
Developed by **Manikanta Kiran**
>>>>>>> d3ecd89fb246adba57964429a5b3d210d2b3531e
