"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/logo";
import { User, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

type LoginScreenProps = {
  onLogin: () => void;
};

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState(false);

  const handleLoginClick = () => {
    const usuarioValido = usuario.trim().toLowerCase().endsWith("qp");
    const senhaValida = senha === "22";

    if (usuarioValido && senhaValida) {
      setError(false);
      onLogin();
    } else {
      setError(true);
    }
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-4">
      <Card
        className={cn(
          "w-full max-w-sm border-primary/20 bg-card/80 backdrop-blur-sm shadow-2xl shadow-primary/10",
          error && "animate-shake"
        )}
        onAnimationEnd={() => setError(false)}
      >
        <CardHeader className="items-center">
          <Logo />
          <CardTitle className="pt-6 text-3xl font-bold uppercase tracking-wider">
            THEUQP
          </CardTitle>
          <CardDescription>Faça login para acessar o painel</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative flex items-center">
            <User className="absolute left-3 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Usuário"
              className={cn("pl-10", error && "border-destructive ring-destructive/50 ring-2")}
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
            />
          </div>
          <div className="relative flex items-center">
            <Lock className="absolute left-3 h-5 w-5 text-muted-foreground" />
            <Input
              type="password"
              placeholder="Senha"
              className={cn("pl-10", error && "border-destructive ring-destructive/50 ring-2")}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleLoginClick();
                }
              }}
            />
          </div>
          {error && (
            <p className="text-center text-sm text-destructive">
              Usuário ou senha inválidos
            </p>
          )}
        </CardContent>
        <CardFooter className="flex flex-col items-center gap-4 pt-6">
          <Button
            className="w-full font-bold uppercase tracking-wider transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_hsl(var(--primary))] hover:shadow-[0_0_25px_hsl(var(--primary))]"
            onClick={handleLoginClick}
          >
            Entrar
          </Button>
          <p className="text-xs text-muted-foreground">acesso exclusivo 🔒</p>
        </CardFooter>
      </Card>
    </main>
  );
}
