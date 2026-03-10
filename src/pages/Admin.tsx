import { useAuth } from "@/contexts/AuthContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Navigate, Link } from "react-router-dom";
import { Users, Calendar, Package, Clock } from "lucide-react";

export default function Admin() {
  const { user, isAdmin, loading } = useAuth();

  // Cards do dashboard
  const dashboardCards = [
    {
      icon: Users,
      label: "Alunos Cadastrados",
      value: 0,
      link: "/admin/alunos",
    },
    {
      icon: Package,
      label: "Planos Ativos",
      value: 0,
      link: "/admin/planos",
    },
    {
      icon: Calendar,
      label: "Agendamentos Hoje",
      value: 0,
      link: "/admin/agendamentos",
    },
    {
      icon: Clock,
      label: "Aulas Realizadas",
      value: 0,
      link: "/admin/aulas",
    },
  ];

  if (loading)
    return (
      <div className="min-h-screen bg-background flex items-center justify-center text-muted-foreground">
        Carregando...
      </div>
    );

  if (!user || !isAdmin) return <Navigate to="/" />;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-1">Painel Administrativo</h1>
            <p className="text-muted-foreground">
              Gerencie alunos, planos e agendamentos
            </p>
          </div>

          {/* Cards do Dashboard */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {dashboardCards.map(({ icon: Icon, label, value, link }) => (
              <div
                key={label}
                className="bg-card border border-border rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <Icon className="h-5 w-5 text-primary" />
                    <span className="text-sm text-muted-foreground">
                      {label}
                    </span>
                  </div>

                  <p className="text-2xl font-bold mb-4">{value}</p>
                </div>

                <Link to={link}>
                  <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg hover:opacity-90 transition">
                    Acessar
                  </button>
                </Link>
              </div>
            ))}
          </div>

          {/* Área de Agendamentos */}
          <div className="bg-card border border-border rounded-xl p-8 text-center">
            <Calendar className="h-12 w-12 text-primary mx-auto mb-4" />

            <h2 className="text-xl font-bold mb-2">Nenhum agendamento</h2>

            <p className="text-muted-foreground">
              Os agendamentos dos alunos aparecerão aqui.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
