import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import instructorImg from '@/assets/instructor-natalia.jpg';

const credentials = [
  'Instrutora credenciada pelo DETRAN',
  'Especialista em alunos iniciantes',
  'Metodologia calma e personalizada',
  'Alto índice de aprovação de alunos',
];

export function AboutInstructor() {
  return (
    <section id="instrutora" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-center"
        >
          Sobre a <span className="text-gradient-gold">Instrutora</span>
        </motion.h2>
        <p className="text-muted-foreground text-center text-lg mb-16 max-w-2xl mx-auto">
          Conheça quem vai te acompanhar nessa jornada.
        </p>

        <Card className="max-w-5xl mx-auto overflow-hidden shadow-dark border-0">
          <div className="grid md:grid-cols-2">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[3/4] md:aspect-auto"
            >
              <img
                src={instructorImg}
                alt="Instrutora Natália ao lado do veículo de autoescola"
                className="w-full h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-tr-none"
              />
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-8 md:p-12 flex flex-col justify-center bg-card"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-card-foreground mb-2">
                Natália
              </h3>
              <span className="text-primary font-semibold text-sm mb-6">
                Instrutora de Direção
              </span>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Instrutora de direção dedicada a ajudar alunos a conquistarem
                segurança e confiança no trânsito, com aulas personalizadas e
                foco em quem está começando.
              </p>
              <ul className="space-y-4">
                {credentials.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-card-foreground text-sm font-medium">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </Card>
      </div>
    </section>
  );
}
