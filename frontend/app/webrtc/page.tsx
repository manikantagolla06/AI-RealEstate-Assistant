"use client";

import { useEffect, useRef, useState } from "react";

export default function WebRTCPage() {
  const [streaming, setStreaming] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);

  const startStream = async () => {
    try {
      const stream =
        await navigator.mediaDevices.getUserMedia({
          audio: true,
          video: false,
        });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      setStreaming(true);

      console.log("🎤 Mic Connected");
    } catch (err) {
      console.error(err);
    }
  };

  const stopStream = () => {
    const stream =
      videoRef.current?.srcObject as MediaStream;

    stream?.getTracks().forEach((track) => {
      track.stop();
    });

    setStreaming(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        🎤 WebRTC Voice Agent
      </h1>

      <div className="flex gap-4">

        <button
          onClick={startStream}
          className="bg-green-600 px-6 py-4 rounded-xl"
        >
          Start Mic
        </button>

        <button
          onClick={stopStream}
          className="bg-red-600 px-6 py-4 rounded-xl"
        >
          Stop Mic
        </button>

      </div>

      <div className="mt-8">
        Status:
        {streaming
          ? " 🟢 Streaming"
          : " 🔴 Stopped"}
      </div>

      <audio
        autoPlay
        ref={videoRef}
      />
    </div>
  );
}