import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Como funcionam as aulas?',
    answer:
      'As aulas são práticas e realizadas no veículo da instrutora. Cada aula tem duração de 50 minutos e o conteúdo é adaptado ao seu nível de experiência. Você pode agendar os horários que melhor se encaixam na sua rotina.',
  },
  {
    question: 'Preciso já ter iniciado o processo no DETRAN?',
    answer:
      'Sim, para fazer as aulas práticas é necessário ter o LADV (Licença de Aprendizagem de Direção Veicular) ativo, que é emitido pelo DETRAN após a conclusão das aulas teóricas e aprovação no exame teórico.',
  },
  {
    question: 'As aulas são para iniciantes?',
    answer:
      'Sim! Sou especialista em alunos iniciantes. Utilizo uma metodologia calma e personalizada para que você se sinta seguro desde a primeira aula. Também atendo alunos que já têm alguma experiência e precisam de reforço.',
  },
  {
    question: 'Posso escolher horários flexíveis?',
    answer:
      'Sim, trabalho com horários flexíveis de segunda a sábado. Você pode agendar suas aulas pelo sistema online ou entrar em contato pelo WhatsApp para combinar o melhor horário.',
  },
  {
    question: 'Qual região de atendimento?',
    answer:
      'Atendo na região metropolitana de Fortaleza, incluindo as principais vias urbanas e rodovias utilizadas nas provas do DETRAN. As aulas práticas são realizadas em percursos semelhantes aos da prova.',
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-bold text-secondary-foreground mb-4 text-center"
        >
          Perguntas <span className="text-gradient-gold">Frequentes</span>
        </motion.h2>
        <p className="text-secondary-foreground/60 text-center text-lg mb-16 max-w-2xl mx-auto">
          Tire suas dúvidas sobre as aulas de direção.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-secondary border border-border rounded-lg px-6 data-[state=open]:shadow-gold"
              >
                <AccordionTrigger className="text-secondary-foreground text-left hover:no-underline hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-secondary-foreground/60 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
