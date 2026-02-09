"use client";

import { useState } from "react";
import { Logo } from "@/components/logo";
import { FeatureToggle } from "@/components/feature-toggle";
import { Button } from "@/components/ui/button";
import { Gamepad2, Target, Waves, Crosshair, Sparkles } from "lucide-react";

const features = [
  { id: "headtrick", label: "Headtrick", icon: <Target /> },
  { id: "tremedeira", label: "Remover Tremedeira", icon: <Waves /> },
  { id: "mira", label: "Estabilização de Mira", icon: <Crosshair /> },
  { id: "clean", label: "Clean ++", icon: <Sparkles /> },
];

export default function PanelScreen() {
  const [activeFeatures, setActiveFeatures] = useState<Record<string, boolean>>(
    {}
  );

  const handleToggle = (featureId: string, isActive: boolean) => {
    setActiveFeatures((prev) => ({ ...prev, [featureId]: isActive }));
  };

  const isAnyFeatureActive = Object.values(activeFeatures).some(
    (status) => status
  );

  return (
    <main className="min-h-screen w-full bg-background bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background">
      <div className="mx-auto w-full max-w-md p-4">
        <header className="flex flex-col items-center py-8 text-center">
          <Logo size="sm" />
          <h1 className="mt-4 text-4xl font-bold tracking-tight">
            theuqp painel
          </h1>
          <p className="mt-2 text-muted-foreground">
            Ative as funções desejadas e entre no jogo para uma nova
            experiência.
          </p>
        </header>

        <section className="space-y-3">
          {features.map((feature) => (
            <FeatureToggle
              key={feature.id}
              icon={feature.icon}
              label={feature.label}
              onToggle={(isActive) => handleToggle(feature.id, isActive)}
            />
          ))}
        </section>

        <footer className="mt-8">
          <Button
            disabled={!isAnyFeatureActive}
            className="h-14 w-full text-lg font-bold uppercase tracking-wider transition-all duration-300 enabled:bg-primary enabled:text-primary-foreground enabled:shadow-[0_0_15px_hsl(var(--primary))] hover:enabled:shadow-[0_0_25px_hsl(var(--primary))] disabled:bg-card disabled:text-muted-foreground disabled:cursor-not-allowed"
          >
            <Gamepad2 className="mr-2" />
            Entrar no Free Fire
          </Button>
        </footer>
      </div>
    </main>
  );
}
