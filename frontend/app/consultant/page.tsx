"use client";

import { useState, useRef, useEffect } from "react";

export default function ConsultantPage() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = {
      role: "user",
      content: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    const currentMessage = message;
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
    user_id:
      localStorage.getItem("user_id"),

    message: currentMessage,

    history: messages,
}),
        }
      );

      const data = await response.json();
      console.log(data);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.response,
          recommendations:data.recommendations || [],
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "❌ Something went wrong.",
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-4xl mx-auto p-10">

        <h1 className="text-5xl font-bold mb-8">
          🤖 AI Property Consultant
        </h1>

        <div className="bg-white/5 rounded-3xl p-6 h-[600px] overflow-y-auto border border-white/10">

          {messages.length === 0 && (
            <div className="text-slate-400 text-center mt-20">
              Start a conversation with your AI Property Consultant 🏠
            </div>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`mb-4 ${
                msg.role === "user"
                  ? "text-right"
                  : "text-left"
              }`}
            >
              <div
                className={`inline-block max-w-[80%] p-4 rounded-2xl ${
                  msg.role === "user"
                    ? "bg-blue-600"
                    : "bg-slate-800"
                }`}
              >
                <>
  <p>{msg.content}</p>

  {msg.role === "assistant" &&
    msg.recommendations?.length > 0 && (

      <div className="grid md:grid-cols-2 gap-4 mt-5">

        {msg.recommendations.map((property:any)=>(

          <div
            key={property.id}
            className="bg-slate-900 rounded-xl overflow-hidden border border-slate-700"
          >

            <img
              src={
                property.image_url ||
                "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200"
              }
              className="h-40 w-full object-cover"
            />

            <div className="p-4">

              <h3 className="font-bold">
                {property.title}
              </h3>

              <p className="text-slate-400">
                {property.location}
              </p>

              <p className="text-blue-400">
                ₹{property.price?.toLocaleString()}
              </p>

            </div>

          </div>

        ))}

      </div>

  )}

</>
              </div>
            </div>
          ))}

          {loading && (
            <div className="mb-4 text-left">
              <div className="inline-block bg-slate-800 p-4 rounded-2xl">
                Typing...
              </div>
            </div>
          )}

          <div ref={bottomRef}></div>

        </div>

        <div className="flex gap-4 mt-6">

          <input
            value={message}
            onChange={(e) =>
              setMessage(e.target.value)
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
            placeholder="Ask about properties..."
            className="flex-1 bg-slate-800 border border-slate-700 p-4 rounded-2xl outline-none"
          />

          <button
            onClick={sendMessage}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 transition px-8 rounded-2xl disabled:opacity-50"
          >
            Send
          </button>

        </div>
      </div>
    </div>
  );
}