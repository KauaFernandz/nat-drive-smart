import { Award, Users, MapPin } from "lucide-react";

export function AboutSection() {
  return (
    <section id="sobre" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-secondary-foreground mb-6 text-center">
            Conheça a <span className="text-gradient-gold">Natália</span>
          </h2>
          <p className="text-secondary-foreground/60 text-center text-lg mb-12 max-w-2xl mx-auto">
            Instrutora autônoma com mais de 10 anos de experiência formando
            motoristas seguros e confiantes.
          </p>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: "+10 anos",
                desc: "de experiência como instrutora de trânsito credenciada",
              },
              {
                icon: Users,
                title: "+500 alunos",
                desc: "aprovados no Detran com acompanhamento personalizado",
              },
              {
                icon: MapPin,
                title: "Aulas práticas",
                desc: "em vias urbanas e rodovias da sua região",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center">
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-secondary-foreground mb-2">
                  {title}
                </h3>
                <p className="text-secondary-foreground/50 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
