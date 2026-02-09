"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { TriangleAlert } from "lucide-react";

type AttentionScreenProps = {
  onConfirm: () => void;
};

export default function AttentionScreen({ onConfirm }: AttentionScreenProps) {
  const [accepted, setAccepted] = useState(false);

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm border-primary/20 bg-card/80 backdrop-blur-sm shadow-xl shadow-primary/5">
        <CardHeader className="items-center text-center">
          <TriangleAlert className="h-12 w-12 text-primary drop-shadow-[0_0_10px_hsl(var(--primary))]" />
          <CardTitle className="pt-4 text-3xl font-bold tracking-tight">
            ATENÇÃO
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground">
            Este painel só pode ser utilizado em um único dispositivo por vez. O
            compartilhamento de acesso resultará no bloqueio permanente da sua
            conta.
          </p>
        </CardContent>
        <CardFooter className="flex flex-col gap-6 pt-6">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="terms"
              checked={accepted}
              onCheckedChange={(checked) => setAccepted(checked as boolean)}
            />
            <Label htmlFor="terms" className="cursor-pointer text-sm text-muted-foreground">
              Li e aceito os termos acima
            </Label>
          </div>
          <Button
            disabled={!accepted}
            className="w-full font-bold uppercase tracking-wider transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_hsl(var(--primary))] hover:shadow-[0_0_25px_hsl(var(--primary))] disabled:shadow-none disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed"
            onClick={onConfirm}
          >
            Confirmar
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
