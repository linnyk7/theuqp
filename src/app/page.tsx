"use client";

import { useState } from "react";
import LoginScreen from "@/components/screens/login-screen";
import AttentionScreen from "@/components/screens/attention-screen";
import PanelScreen from "@/components/screens/panel-screen";

type View = "login" | "attention" | "panel";

export default function Home() {
  const [view, setView] = useState<View>("login");

  const handleLogin = () => {
    setView("attention");
  };

  const handleConfirm = () => {
    setView("panel");
  };

  if (view === "login") {
    return <LoginScreen onLogin={handleLogin} />;
  }

  if (view === "attention") {
    return <AttentionScreen onConfirm={handleConfirm} />;
  }

  return <PanelScreen />;
}
