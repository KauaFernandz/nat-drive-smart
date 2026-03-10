import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const plans = [
  {
    name: '2 Aulas',
    price: 'R$ 150',
    perLesson: 'R$ 75/aula',
    description: 'Ideal para começar',
    lessons: 2,
    features: [
      'Controle de embreagem',
      'Noções de baliza',
      'Direção em vias urbanas',
      'Veículo incluso',
    ],
    popular: false,
  },
  {
    name: '5 Aulas',
    price: 'R$ 350',
    perLesson: 'R$ 70/aula',
    description: 'Mais popular',
    lessons: 5,
    features: [
      'Tudo do pacote anterior',
      'Direção defensiva completa',
      'Baliza paralela e 45°',
      'Simulado de prova prática',
      'Condução em rodovias',
    ],
    popular: true,
  },
  {
    name: '10 Aulas',
    price: 'R$ 600',
    perLesson: 'R$ 60/aula',
    description: 'Melhor custo-benefício',
    lessons: 10,
    features: [
      'Preparação completa Detran',
      'Todas as manobras',
      'Direção defensiva avançada',
      'Acompanhamento personalizado',
      'Condução urbana e rodoviária',
      'Suporte até a aprovação',
    ],
    popular: false,
  },
];

export function PlansSection() {
  return (
    <section id="planos" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Escolha seu <span className="text-gradient-gold">plano</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            Pacotes para habilitação no Detran — aulas de 1 hora
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                plan.popular
                  ? 'bg-secondary border-2 border-primary shadow-gold'
                  : 'bg-card border border-border shadow-dark hover:border-primary/30'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold-gradient text-primary-foreground text-xs font-bold px-4 py-1 rounded-full">
                  MAIS POPULAR
                </div>
              )}
              <h3 className={`text-xl font-bold mb-1 ${plan.popular ? 'text-secondary-foreground' : 'text-foreground'}`}>
                {plan.name}
              </h3>
              <p className={`text-sm mb-4 ${plan.popular ? 'text-secondary-foreground/60' : 'text-muted-foreground'}`}>
                {plan.description}
              </p>
              <div className="mb-6">
                <span className={`text-4xl font-bold ${plan.popular ? 'text-primary' : 'text-foreground'}`}>
                  {plan.price}
                </span>
                <span className={`text-sm ml-2 ${plan.popular ? 'text-secondary-foreground/50' : 'text-muted-foreground'}`}>
                  {plan.perLesson}
                </span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span className={`text-sm ${plan.popular ? 'text-secondary-foreground/80' : 'text-muted-foreground'}`}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
              <Link to="/cadastro">
                <Button
                  variant={plan.popular ? 'hero' : 'outline'}
                  className="w-full"
                  size="lg"
                >
                  Contratar
                </Button>
              </Link>
            </div>
          ))}
        </div>

        {/* Aula avulsa */}
        <div className="max-w-2xl mx-auto bg-card border border-border rounded-2xl p-8 text-center shadow-dark">
          <h3 className="text-xl font-bold mb-2">Aula Avulsa — Já Habilitados</h3>
          <p className="text-muted-foreground mb-4">
            Para quem já tem CNH e quer praticar ou aperfeiçoar a direção
          </p>
          <span className="text-4xl font-bold text-primary">R$ 100</span>
          <span className="text-muted-foreground text-sm ml-1">/hora</span>
          <div className="mt-6">
            <Link to="/cadastro">
              <Button variant="hero" size="lg">Agendar aula avulsa</Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
