import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const testimonials = [
  {
    name: 'Mariana Silva',
    text: 'Eu tinha muito medo de dirigir, mas as aulas com a Natália me deram confiança. Passei na prova de primeira!',
    rating: 5,
    initials: 'MS',
  },
  {
    name: 'Carlos Eduardo',
    text: 'A Natália tem uma paciência incrível. Ela explica tudo com calma e me ajudou a superar o nervosismo no trânsito.',
    rating: 5,
    initials: 'CE',
  },
  {
    name: 'Ana Beatriz',
    text: 'Recomendo demais! Fiz o pacote completo e me senti preparada para a prova. Aprovada sem nenhum erro!',
    rating: 5,
    initials: 'AB',
  },
  {
    name: 'Lucas Oliveira',
    text: 'Já tinha reprovado duas vezes com outros instrutores. Com a Natália, finalmente consegui minha habilitação!',
    rating: 4,
    initials: 'LO',
  },
  {
    name: 'Fernanda Costa',
    text: 'As aulas são muito bem estruturadas. A Natália se adapta ao ritmo de cada aluno. Super profissional!',
    rating: 5,
    initials: 'FC',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating ? 'text-primary fill-primary' : 'text-muted-foreground'
          }`}
        />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [next]);

  // Show 3 cards on desktop, 1 on mobile
  const getVisibleIndices = () => {
    const indices = [];
    for (let i = 0; i < 3; i++) {
      indices.push((current + i) % testimonials.length);
    }
    return indices;
  };

  return (
    <section id="depoimentos" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-center"
        >
          Depoimentos de <span className="text-gradient-gold">Alunos</span>
        </motion.h2>
        <p className="text-muted-foreground text-center text-lg mb-16 max-w-2xl mx-auto">
          Veja o que nossos alunos dizem sobre a experiência.
        </p>

        <div className="max-w-5xl mx-auto relative">
          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {getVisibleIndices().map((idx, i) => {
              const t = testimonials[idx];
              return (
                <motion.div
                  key={`${idx}-${current}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <Card className="p-6 h-full flex flex-col justify-between border-border bg-card">
                    <div>
                      <StarRating rating={t.rating} />
                      <p className="text-card-foreground/80 mt-4 text-sm leading-relaxed italic">
                        "{t.text}"
                      </p>
                    </div>
                    <div className="flex items-center gap-3 mt-6 pt-4 border-t border-border">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                          {t.initials}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-semibold text-card-foreground">
                        {t.name}
                      </span>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="rounded-full border-border"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? 'w-8 bg-primary'
                      : 'w-2 bg-muted-foreground/30'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="rounded-full border-border"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
