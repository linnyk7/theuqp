import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/logo";
import { User, Lock } from "lucide-react";

type LoginScreenProps = {
  onLogin: () => void;
};

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm border-primary/20 bg-card/80 backdrop-blur-sm shadow-xl shadow-primary/5">
        <CardHeader className="items-center">
          <Logo />
          <CardTitle className="pt-6 text-3xl font-bold uppercase tracking-wider">
            theuqp painel
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative flex items-center">
            <User className="absolute left-3 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Login" className="pl-10" />
          </div>
          <div className="relative flex items-center">
            <Lock className="absolute left-3 h-5 w-5 text-muted-foreground" />
            <Input type="password" placeholder="Senha" className="pl-10" />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col items-center gap-4 pt-6">
          <Button
            className="w-full font-bold uppercase tracking-wider transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_hsl(var(--primary))] hover:shadow-[0_0_25px_hsl(var(--primary))]"
            onClick={onLogin}
          >
            Entrar
          </Button>
          <p className="text-xs text-muted-foreground">acesso exclusivo 🔒</p>
        </CardFooter>
      </Card>
    </main>
  );
}
