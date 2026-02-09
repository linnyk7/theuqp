"use client";

import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { LoaderCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

type FeatureToggleProps = {
  icon: React.ReactNode;
  label: string;
  onToggle: (active: boolean) => void;
};

export function FeatureToggle({ icon, label, onToggle }: FeatureToggleProps) {
  const [isOn, setIsOn] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const handleToggle = (checked: boolean) => {
    if (status === "loading") return;

    setIsOn(checked);
    onToggle(checked);

    if (checked) {
      setStatus("loading");
      setTimeout(() => {
        setStatus("done");
        setTimeout(() => {
          setStatus("idle");
        }, 1000); // Show check for 1 second
      }, 1500); // Simulate loading for 1.5 seconds
    } else {
      setStatus("idle");
    }
  };

  const renderControl = () => {
    switch (status) {
      case "loading":
        return <LoaderCircle className="h-6 w-6 animate-spin text-primary" />;
      case "done":
        return <CheckCircle2 className="h-6 w-6 text-green-400" />;
      default:
        return <Switch checked={isOn} onCheckedChange={handleToggle} />;
    }
  };

  return (
    <div
      className={cn(
        "flex items-center justify-between rounded-lg p-4 transition-colors duration-300 border",
        isOn ? "bg-primary/10 border-primary/30" : "bg-card/80 border-border"
      )}
    >
      <div className="flex items-center gap-4">
        <div
          className={cn(
            "text-primary transition-all",
            isOn && "drop-shadow-[0_0_5px_hsl(var(--primary))]"
          )}
        >
          {icon}
        </div>
        <span className="font-medium text-primary-foreground">{label}</span>
      </div>
      <div className="flex h-6 w-12 items-center justify-center">
        {renderControl()}
      </div>
    </div>
  );
}
