"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type NotificationType = "SUCCESS" | "ERROR" | "INFO";

interface SystemNotification {
  type: NotificationType;
  title: string;
  message: string;
}

interface NotificationContextProps {
  showNotification: (type: NotificationType, title: string, message: string) => void;
}

const NotificationContext = createContext<NotificationContextProps | undefined>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notification, setNotification] = useState<SystemNotification | null>(null);

  const showNotification = (type: NotificationType, title: string, message: string) => {
    setNotification({ type, title, message });
    // Automatically release context lock after 6 seconds
    setTimeout(() => setNotification(null), 6000);
  };

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}

      {/* 
        CRITICAL HUD ALIGNMENT: 
        - Changed 'top-6' to 'top-28 sm:top-32' to guarantee layout clearance below fixed headers
        - Changed 'z-50' to 'z-[9999]' to force positioning above all complex dashboard widgets
      */}
      {notification && (
        <div className={`fixed top-28 sm:top-32 right-4 sm:right-6 z-[9999] w-full max-w-[90vw] sm:max-w-md rounded-sm border p-4 shadow-2xl transition-all animate-in fade-in slide-in-from-top-4 duration-300 font-mono text-white ${
          notification.type === 'ERROR' ? 'border-red-500/40 bg-red-950/90 backdrop-blur-md text-red-200 shadow-red-950/50' :
          notification.type === 'SUCCESS' ? 'border-emerald-500/40 bg-emerald-950/90 backdrop-blur-md text-emerald-200 shadow-emerald-950/50' :
          'border-[#00F0FF]/40 bg-[#07090C]/95 backdrop-blur-md text-cyan-100 shadow-black/80'
        }`}>
          <div className="flex items-start justify-between">
            <div className="flex gap-3">
              <span className="text-sm select-none">
                {notification.type === "ERROR" ? "🛑" : notification.type === "SUCCESS" ? "⚡" : "🛰️"}
              </span>
              <div>
                <span className={`text-xs font-black tracking-widest block uppercase ${
                  notification.type === "ERROR" ? "text-red-400" : notification.type === "SUCCESS" ? "text-emerald-400" : "text-[#00F0FF]"
                }`}>
                  :: SYSTEM_{notification.type}: {notification.title}
                </span>
                <p className="mt-1 font-sans text-[11px] text-slate-300 leading-relaxed">{notification.message}</p>
              </div>
            </div>
            <button 
              onClick={() => setNotification(null)}
              className="text-slate-500 hover:text-white transition-colors text-xs font-sans cursor-pointer bg-transparent border-0 ml-4 focus:outline-none"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotification must be used within a NotificationProvider");
  }
  return context;
}