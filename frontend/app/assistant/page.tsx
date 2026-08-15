"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { startAICall } from "@/services/callService";
export default function VoicePage() {
  const [text, setText] = useState("");
  const [response, setResponse] = useState("");
  const [message, setMessage] = useState("");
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
  const [isSpeaking, setIsSpeaking] = useState(false);
  const recognitionRef = useRef<any>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  
useEffect(() => {
  bottomRef.current?.scrollIntoView({
    behavior: "smooth",
  });
}, [chatHistory]);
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
            user_id: localStorage.getItem("user_id"),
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
  setIsSpeaking(true);
};

speech.onend = () => {

  setIsSpeaking(false);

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

  setIsSpeaking(false);

};
const handleAICall = async () => {
  const result = await startAICall();

  if (result) {
    alert("📞 Aria is calling you...");
  }
};
const sendMessage = async () => {

  if (!message.trim()) return;

  setIsThinking(true);

  const userMessage = message;

  setMessage("");

  try {

    const res = await fetch(
      "http://127.0.0.1:8000/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: localStorage.getItem("user_id"),
          message: userMessage,
          history: chatHistory,
        }),
      }
    );

    const data = await res.json();

    setChatHistory((prev) => [
      ...prev,
      {
        role: "user",
        content: userMessage,
      },
      {
        role: "assistant",
        content: data.response,
        recommendations: data.recommendations || [],
      },
    ]);

    setIsThinking(false);

    const speech =
      new SpeechSynthesisUtterance(
        data.response
      );

    speech.lang = "en-US";

    window.speechSynthesis.speak(
      speech
    );

  } catch {

    setIsThinking(false);

  }

};
  
  

  return (
  <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">

    <div className="max-w-5xl mx-auto px-8 py-10">

      {/* Header */}

      <div className="flex justify-between items-start">

<div className="flex-1 text-center">
        <h1 className="text-5xl font-bold">
          ✨ Aria AI Assistant 
          <p className="text-slate-400 text-xl mt-3">
            AI Real Estate Assistant
            </p>
        </h1>

        <p className="mt-5 text-slate-400 text-lg">
         Hello {username} 👋
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">

  {[
    "Find me a villa under 2 Cr",
    "Show apartments in Hyderabad",
    "Book a site visit",
    "Recommend luxury homes"
  ].map((prompt) => (

    <button
      key={prompt}
      onClick={() => {
        setMessage(prompt);
      }}
      className="bg-slate-800 hover:bg-blue-600 px-5 py-3 rounded-full transition"
    >
      {prompt}
    </button>

  ))}

</div>
        <p className="text-slate-500 mt-3">
          {isListening
            ? "🎙️ Listening... Speak naturally."
            : "Search properties, ask about projects, book appointments, or start a natural voice conversation."}
        </p>

      </div>

<div>

<button
  onClick={handleAICall}
  className="bg-green-600 hover:bg-green-700 px-5 py-3 rounded-full transition"
>
  📞 Talk with Aria
</button>

</div>

</div>

{/* Modern Mic */}

      <div className="flex justify-center my-10">

        <button
         onClick={() => {

  if (isListening || isSpeaking) {

    stopListening();

  } else {

    startListening();

  }

}}
          className={`

          w-20
          h-20
          rounded-full
          flex
          items-center
          justify-center
          transition-all
          duration-300

          ${
isListening || isSpeaking
  ? "bg-red-500 animate-pulse shadow-[0_0_50px_rgba(239,68,68,0.8)] scale-110"
  : "bg-slate-800 border border-slate-700 hover:border-blue-500 hover:scale-110 shadow-xl"
}

          `}
        >

          {isSpeaking ? (

  <span className="text-3xl font-bold">
    ⏸
  </span>

) : (

  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="white"
    viewBox="0 0 24 24"
    className="w-9 h-9"
  >
    <path d="M12 14a3 3 0 003-3V6a3 3 0 10-6 0v5a3 3 0 003 3zm5-3a1 1 0 112 0 7 7 0 11-14 0 1 1 0 112 0 5 5 0 0010 0zm-4 9a1 1 0 11-2 0v-2a1 1 0 112 0v2z"/>
  </svg>

)}

        </button>

      </div>

      <div >

        {/* Conversation */}

        <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 h-[60vh] overflow-y-auto shadow-2xl">

          <h2 className="text-2xl font-bold mb-8">
            💬 Conversation
          </h2>
          {isThinking && (

<div className="mb-6">

<div className="mb-6 flex items-center gap-3">

<div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>

<p>

✨ Aria is analyzing your request...

</p>

</div>

</div>

)}
{chatHistory.length === 0 && (

<div className="text-center py-20">

<h2 className="text-4xl font-bold">

👋 Welcome to Aria

</h2>

<p className="mt-5 text-slate-400">

I can help you search properties,

recommend homes,

book appointments,

and even call you.

</p>

</div>

)}
          {chatHistory.map((msg, index) => (
            
            <div
              key={index}
              className={`mb-5 ${
                msg.role === "user"
                  ? "text-right"
                  : "text-left"
              }`}
            >
              <div ref={bottomRef}></div>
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
            className="bg-slate-950 rounded-2xl overflow-hidden border border-slate-700 hover:border-blue-500 transition-all duration-300 hover:scale-[1.02]"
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

              <div className="mt-4 space-y-3">

  <Link
    href={`/properties/${property.id}`}
    className="block w-full bg-blue-600 hover:bg-blue-700 rounded-xl py-3 font-semibold text-center transition"
  >
    View Property
  </Link>

  <button
    className="w-full bg-red-600 hover:bg-red-700 rounded-xl py-2"
  >
    ❤️ Save
  </button>

  <button
    className="w-full bg-green-600 hover:bg-green-700 rounded-xl py-2"
  >
    📞 AI Call
  </button>

</div>
            </div>

          </div>

        ))}

      </div>

  )}
</div>

            </div>

          ))}

          

        </div>

       
        </div>
<div className="mt-6 flex items-center gap-3">

<input

value={message}

onChange={(e)=>
setMessage(e.target.value)
}

onKeyDown={(e)=>{

if(e.key==="Enter")
sendMessage();

}}

placeholder="Ask anything about properties..."

className="flex-1 bg-slate-900 border border-slate-700 rounded-full px-6 py-4 outline-none focus:border-blue-500"

/>

<button

onClick={()=>{

if(isListening){

stopListening();

}else{

startListening();

}

}}

className="w-14 h-14 rounded-full bg-slate-800 hover:bg-slate-700"

>

🎤

</button>

<button

onClick={sendMessage}

className="w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-700"

>

➜

</button>

</div>
      </div>

    </div>
);
}
  