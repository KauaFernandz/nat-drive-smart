import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, Clock, Car } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center bg-hero pt-16"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(48_100%_50%/0.08),transparent_60%)]" />
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6">
            <Car className="h-4 w-4 text-primary" />
            <span className="text-primary text-sm font-medium">
              +10 anos de experiência
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-secondary-foreground leading-tight mb-6">
            Sua habilitação{" "}
            <span className="text-gradient-gold">começa aqui.</span>
          </h1>
          <p className="text-lg md:text-xl text-secondary-foreground/60 mb-8 max-w-xl leading-relaxed">
            Aulas de direção para carro e moto com a instrutora Natália. Você
            não precisa trazer veículo — é só agendar e aprender.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link to="/cadastro">
              <Button variant="hero" size="lg" className="text-base px-8 py-6">
                Começar agora
              </Button>
            </Link>
            <a href="#planos">
              <Button
                variant="outline"
                size="lg"
                className="text-base px-8 py-6 border-primary text-primary hover:bg-primary hover:text-black"
              >
                Ver planos
              </Button>
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Shield, label: "Carro e Moto", desc: "Categorias A e B" },
              {
                icon: Clock,
                label: "Horários Flexíveis",
                desc: "Agenda online",
              },
              {
                icon: Car,
                label: "Veículo Incluso",
                desc: "Não precisa trazer",
              },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-secondary-foreground">
                    {label}
                  </p>
                  <p className="text-xs text-secondary-foreground/50">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
