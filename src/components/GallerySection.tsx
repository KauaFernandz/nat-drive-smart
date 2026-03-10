import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';

import veiculoImg from '@/assets/gallery/veiculo.jpg';
import interiorImg from '@/assets/gallery/interior.jpg';
import aulaPraticaImg from '@/assets/gallery/aula-pratica.jpg';
import certificadosImg from '@/assets/gallery/certificados.jpg';
import ambienteAulaImg from '@/assets/gallery/ambiente-aula.jpg';

const images = [
  { src: veiculoImg, alt: 'Veículo utilizado nas aulas' },
  { src: interiorImg, alt: 'Interior do carro' },
  { src: aulaPraticaImg, alt: 'Aula prática de direção' },
  { src: certificadosImg, alt: 'Certificados e credenciais' },
  { src: ambienteAulaImg, alt: 'Ambiente de aula teórica' },
];

export function GallerySection() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section id="galeria" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-bold text-secondary-foreground mb-4 text-center"
        >
          Galeria de <span className="text-gradient-gold">Fotos</span>
        </motion.h2>
        <p className="text-secondary-foreground/60 text-center text-lg mb-16 max-w-2xl mx-auto">
          Conheça a estrutura e o ambiente das aulas.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {images.map((img, i) => (
            <motion.button
              key={img.alt}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              onClick={() => setSelected(img.src)}
              className={`group relative overflow-hidden rounded-lg cursor-pointer ${
                i === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover aspect-square transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300" />
              <span className="absolute bottom-0 left-0 right-0 p-3 text-sm font-medium text-secondary-foreground bg-gradient-to-t from-secondary/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                {img.alt}
              </span>
            </motion.button>
          ))}
        </div>

        <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
          <DialogContent className="max-w-4xl p-2 bg-secondary border-border">
            {selected && (
              <img
                src={selected}
                alt="Visualização ampliada"
                className="w-full h-auto rounded-lg"
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
