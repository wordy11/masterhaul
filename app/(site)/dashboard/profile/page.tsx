"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useNotification } from "@/context/NotificationContext"; // Import Global Hook

export default function OperatorCameraProfile() {
  const router = useRouter();
  const { showNotification } = useNotification(); // Consume Global Notification Hook

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [operatorEmail, setOperatorEmail] = useState("");
  const [currentDp, setCurrentDp] = useState<string | null>(null);
  const [capturedBase64, setCapturedBase64] = useState<string | null>(null);
  
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [streamInstance, setStreamInstance] = useState<MediaStream | null>(null);
  const [isCommitting, setIsCommitting] = useState(false);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const response = await fetch("/api/auth/me");
        if (response.ok) {
          const data = await response.json();
          setOperatorEmail(data.user.email);
          if (data.user.image) setCurrentDp(data.user.image);
        }
      } catch (err) {
        showNotification("ERROR", "IDENTITY REJECTION", "Could not sync backend data credentials.");
      }
    }
    fetchProfile();
  }, [showNotification]);

  const activateCameraMatrix = async () => {
    setCapturedBase64(null);
    try {
      const constraints = {
        video: { width: { ideal: 640 }, height: { ideal: 640 }, facingMode: "user" },
        audio: false,
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      setStreamInstance(stream);
      setIsCameraActive(true);
      
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {
            showNotification("ERROR", "HARDWARE BLOCK", "Active stream frame play request rejected.");
          });
        }
      }, 50);
    } catch (err) {
      showNotification("ERROR", "PERMISSIONS DENIED", "Device video hardware inaccessible.");
    }
  };

  const captureFramePayload = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    if (context) {
      const targetWidth = video.videoWidth || 400;
      const targetHeight = video.videoHeight || 400;
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      
      context.translate(targetWidth, 0);
      context.scale(-1, 1);
      context.drawImage(video, 0, 0, targetWidth, targetHeight);
      context.setTransform(1, 0, 0, 1, 0, 0);
      
      const base64Data = canvas.toDataURL("image/jpeg", 0.9);
      setCapturedBase64(base64Data);
      
      if (streamInstance) {
        streamInstance.getTracks().forEach((track) => track.stop());
      }
      setStreamInstance(null);
      setIsCameraActive(false);
      showNotification("INFO", "BUFFER STAGED", "Biometric frame captured cleanly.");
    }
  };

  const deactivateCameraMatrix = () => {
    if (streamInstance) streamInstance.getTracks().forEach((track) => track.stop());
    setIsCameraActive(false);
    setStreamInstance(null);
    setCapturedBase64(null);
  };

  const handleLedgerSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!capturedBase64 || isCommitting) return;

    setIsCommitting(true);
    try {
      const response = await fetch("/api/user/profile-image", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: capturedBase64 }),
      });

      if (response.ok) {
        setCurrentDp(capturedBase64);
        setCapturedBase64(null);
        showNotification("SUCCESS", "CORE ACCESS LOCKED", "Biometric signature successfully synced.");
        router.refresh();
      } else {
        showNotification("ERROR", "COMMIT FAILURE", "Ledger database rejected image string payload.");
      }
    } catch (err) {
      showNotification("ERROR", "NETWORK TIMEOUT", "Packet collision across the transport gateway.");
    } finally {
      setIsCommitting(false);
    }
  };

  return (
    <section className="min-h-screen bg-[#07090C] pt-24 pb-16 text-white font-mono">
      <div className="mx-auto max-w-xl px-4">
        {/* The banner layout logic is gone from here! It renders globally from the provider */}
        
        <div className="mb-6 flex items-center justify-between border-b border-[#1F262E] pb-4">
          <div>
            <h1 className="text-sm font-black uppercase tracking-wider text-[#00F0FF]">:: Biometric Verification Gateway</h1>
          </div>
          <button onClick={() => router.push("/dashboard")} className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer bg-transparent border-0">
            ← Dashboard
          </button>
        </div>

        <div className="rounded-sm border border-[#1F262E] bg-[#0D0F12] p-6 shadow-2xl">
          {/* ... Remaining Profile View Form Code Stays Identical ... */}
          <form onSubmit={handleLedgerSubmission} className="space-y-6">
            <div>
              <div className="relative aspect-square w-full max-w-[360px] mx-auto rounded-sm border border-[#1F262E] bg-[#07090C] overflow-hidden flex items-center justify-center">
                <video ref={videoRef} autoPlay playsInline muted controls={false} className={`h-full w-full object-cover scale-x-[-1] ${isCameraActive && !capturedBase64 ? "block" : "hidden"}`} />
                {capturedBase64 && <img src={capturedBase64} alt="Captured signature" className="h-full w-full object-cover" />}
                {!isCameraActive && !capturedBase64 && (
                  <div className="text-center p-4 space-y-2 select-none">
                    <span className="block text-2xl opacity-30 animate-pulse">📹</span>
                    <span className="block text-[10px] text-slate-500 uppercase tracking-wider">Webcam Input Offline</span>
                  </div>
                )}
              </div>
            </div>
            <canvas ref={canvasRef} className="hidden" />
            <div className="space-y-3">
              {!isCameraActive && !capturedBase64 && (
                <button type="button" onClick={activateCameraMatrix} className="w-full rounded-sm border border-[#00F0FF]/30 bg-[#00F0FF]/5 text-[#00F0FF] py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-[#00F0FF]/10 transition-colors cursor-pointer">
                  Connect Hardware Camera
                </button>
              )}
              {isCameraActive && !capturedBase64 && (
                <div className="flex gap-2">
                  <button type="button" onClick={deactivateCameraMatrix} className="w-1/3 rounded-sm border border-slate-800 bg-slate-900 text-xs font-bold uppercase text-slate-400 hover:text-white transition-colors">Abort</button>
                  <button type="button" onClick={captureFramePayload} className="w-2/3 rounded-sm bg-white text-black py-2.5 text-xs font-black uppercase tracking-widest hover:bg-slate-200 transition-colors cursor-pointer">📸 Execute Capture</button>
                </div>
              )}
              {capturedBase64 && (
                <div className="flex gap-2">
                  <button type="button" onClick={activateCameraMatrix} className="w-1/3 rounded-sm border border-[#1F262E] bg-[#07090C] text-xs font-bold uppercase text-slate-400 hover:text-white transition-colors">Retake</button>
                  <button type="submit" disabled={isCommitting} className="w-2/3 rounded-sm bg-[#00F0FF] text-black py-2.5 text-xs font-black uppercase tracking-widest hover:bg-[#00D8E6] disabled:bg-slate-800 disabled:text-slate-500 transition-colors cursor-pointer">
                    {isCommitting ? "ENCRYPTING..." : "Commit Asset"}
                  </button>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}