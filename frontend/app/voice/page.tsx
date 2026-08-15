"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";

export default function VoicePage() {
  const [text, setText] = useState("");
  const [response, setResponse] = useState("");
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [chatHistory, setChatHistory] = useState<
  {
    role: string;
    content: string;
    recommendations?: any[];
  }[]
>([]);
  const [isListening, setIsListening] = useState(false);
const userId = localStorage.getItem("user_id");
  const recognitionRef = useRef<any>(null);
  const [username, setUsername] = useState("");
  useEffect(() => {
  const name = localStorage.getItem("name") || "";
  setUsername(name);
}, []);
  const startListening = () => {
    if (isListening) return;

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition Not Supported");
      return;
    }

    const recognition = new SpeechRecognition();

    recognitionRef.current = recognition;

    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = async (event: any) => {
      window.speechSynthesis.cancel();

      const transcript =
        event.results[event.results.length - 1][0].transcript;

      setText(transcript);
      setIsThinking(true);

      try {
        const res = await fetch("http://127.0.0.1:8000/chat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id:userId,
            message: transcript,
            history: chatHistory,
          }),
        });

        const data = await res.json();

        setIsThinking(false);
        setResponse(data.response);
        setRecommendations(data.recommendations || []);

        setChatHistory((prev) => [
            ...prev,
            {
              role: "user",
              content: transcript,
            },
            {
              role: "assistant",
              content: data.response,
              recommendations: data.recommendations || [],
            },
          ]);

        recognition.stop();

const speech = new SpeechSynthesisUtterance(data.response);

speech.lang = "en-US";

speech.onstart = () => {
  recognition.stop();
};

speech.onend = () => {
  setTimeout(() => {
    try {
      recognitionRef.current?.start();
    } catch (err) {
      console.log(err);
    }
  }, 500);
};

window.speechSynthesis.speak(speech);
      } catch (err) {
        setIsThinking(false);
        setResponse("Failed to connect to AI.");
      }
    };

    recognition.onerror = () => {};

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    window.speechSynthesis.cancel();
    setIsListening(false);
  };

  
  

  return (
  <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">

    <div className="max-w-7xl mx-auto px-8 py-10">

      {/* Header */}

      <div className="text-center">

        <h1 className="text-5xl font-bold">
          ✨ Aria Voice Assistant
        </h1>

        <p className="mt-5 text-slate-400 text-lg">
         Hello {username} 👋
        </p>

        <p className="text-slate-500 mt-3">
          {isListening
            ? "🎙️ Listening... Speak naturally."
            : "Tap the microphone to start talking"}
        </p>

      </div>

      {/* Modern Mic */}

      <div className="flex justify-center my-10">

        <button
          onClick={() => {
            if (isListening) {
              stopListening();
            } else {
              startListening();
            }
          }}
          className={`

          w-24
          h-24
          rounded-full
          flex
          items-center
          justify-center
          transition-all
          duration-300

          ${
            isListening
              ? "bg-red-500 animate-pulse shadow-[0_0_50px_rgba(239,68,68,0.8)] scale-110"
              : "bg-slate-800 border border-slate-700 hover:border-blue-500 hover:scale-110 shadow-xl"
          }

          `}
        >

          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="white"
            viewBox="0 0 24 24"
            className="w-10 h-10"
          >
            <path d="M12 14a3 3 0 003-3V6a3 3 0 10-6 0v5a3 3 0 003 3zm5-3a1 1 0 112 0 7 7 0 11-14 0 1 1 0 112 0 5 5 0 0010 0zm-4 9a1 1 0 11-2 0v-2a1 1 0 112 0v2z"/>
          </svg>

        </button>

      </div>

      <div className="grid lg:grid-cols-3 gap-8">

        {/* Conversation */}

        <div className="lg:col-span-2 bg-slate-900 rounded-3xl border border-slate-800 p-8 h-[700px] overflow-y-auto">

          <h2 className="text-2xl font-bold mb-8">
            💬 Conversation
          </h2>

          {chatHistory.map((msg, index) => (

            <div
              key={index}
              className={`mb-5 ${
                msg.role === "user"
                  ? "text-right"
                  : "text-left"
              }`}
            >

              <div
  className={`inline-block max-w-[80%] rounded-2xl px-5 py-4 ${
    msg.role === "user"
      ? "bg-blue-600"
      : "bg-slate-800"
  }`}
>
  <p>{msg.content}</p>

  {msg.role === "assistant" &&
    msg.recommendations &&
    msg.recommendations.length > 0 && (

      <div className="grid md:grid-cols-2 gap-4 mt-6">

        {msg.recommendations.map((property: any) => (

          <div
            key={property.id}
            className="bg-slate-950 rounded-xl overflow-hidden border border-slate-700"
          >

            <img
              src={
                property.image_url ||
                "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200"
              }
              className="w-full h-36 object-cover"
            />

            <div className="p-4">

              <h3 className="font-bold text-lg">
                {property.title}
              </h3>

              <p className="text-slate-400">
                📍 {property.location}
              </p>

              <p className="text-blue-400 font-semibold mt-2">
                ₹{property.price?.toLocaleString()}
              </p>

              <p className="text-slate-400 text-sm">
                {property.bedrooms} BHK • {property.area} Sq.ft
              </p>

              <Link href={`/properties/${property.id}`}>
                <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 rounded-lg py-2">
                  View Property
                </button>
              </Link>

            </div>

          </div>

        ))}

      </div>

  )}
</div>

            </div>

          ))}

          

        </div>

        {/* Right Panel */}

        <div className="space-y-6">

          <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6">

            <h3 className="text-xl font-bold mb-4">
              🎤 Last Voice Input
            </h3>

            <p>{text || "Waiting..."}</p>

          </div>

          <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6">

            <h3 className="text-xl font-bold mb-4">
              🤖 Aria
            </h3>

            {isThinking ? (

              <div className="text-yellow-400 animate-pulse font-semibold">
                🤔 Aria is thinking...
              </div>

            ) : (

              <p>{response || "Waiting..."}</p>

            )}

          </div>

          <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6">

            <h3 className="text-xl font-bold mb-4">
              📡 Status
            </h3>

            <p className="font-semibold">

              {isListening
                ? "🟢 Listening"
                : "⚪ Idle"}

            </p>

          </div>

        </div>

      </div>

    </div>

  </div>
);
}
  