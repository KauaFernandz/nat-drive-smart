import { useAuth } from "@/hooks/useAuth";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { BookOpen, Calendar, Clock, Package } from "lucide-react";
import { Navigate } from "react-router-dom";

export default function Dashboard() {
  const { user, loading } = useAuth();

  if (loading)
    return (
      <div className="min-h-screen bg-background flex items-center justify-center text-muted-foreground">
        Carregando...
      </div>
    );
  if (!user) return <Navigate to="/login" />;

  const userName = user.user_metadata?.full_name || "Aluno";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-1">Olá, {userName}! 👋</h1>
            <p className="text-muted-foreground">
              Bem-vindo à sua área do aluno
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              {
                icon: Package,
                label: "Plano Ativo",
                value: "Nenhum",
                color: "text-primary",
              },
              {
                icon: BookOpen,
                label: "Aulas Restantes",
                value: "0",
                color: "text-primary",
              },
              {
                icon: Calendar,
                label: "Próxima Aula",
                value: "—",
                color: "text-primary",
              },
              {
                icon: Clock,
                label: "Aulas Realizadas",
                value: "0",
                color: "text-primary",
              },
            ].map(({ icon: Icon, label, value, color }) => (
              <div
                key={label}
                className="bg-card border border-border rounded-xl p-6"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Icon className={`h-5 w-5 ${color}`} />
                  <span className="text-sm text-muted-foreground">{label}</span>
                </div>
                <p className="text-2xl font-bold">{value}</p>
              </div>
            ))}
          </div>

          <div className="bg-card border border-border rounded-xl p-8 text-center">
            <Package className="h-12 w-12 text-primary mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2">Nenhum plano contratado</h2>
            <p className="text-muted-foreground mb-6">
              Contrate um plano para começar a agendar suas aulas de direção.
            </p>
            <a href="/#planos">
              <Button variant="hero" size="lg">
                Ver planos disponíveis
              </Button>
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
