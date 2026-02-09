"use client";

import { useState } from "react";
import LoginScreen from "@/components/screens/login-screen";
import AttentionScreen from "@/components/screens/attention-screen";
import PanelScreen from "@/components/screens/panel-screen";
import MatrixBackground from "@/components/matrix-background";

type View = "login" | "attention" | "panel";

export default function Home() {
  const [view, setView] = useState<View>("login");

  const handleLogin = () => {
    setView("attention");
  };

  const handleConfirm = () => {
    setView("panel");
  };

  return (
    <div className="relative min-h-screen w-full">
      <MatrixBackground />
      <div className="relative z-10">
        {view === "login" && <LoginScreen onLogin={handleLogin} />}
        {view === "attention" && <AttentionScreen onConfirm={handleConfirm} />}
        {view === "panel" && <PanelScreen />}
      </div>
    </div>
  );
}
