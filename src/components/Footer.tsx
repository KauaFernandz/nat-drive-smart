import { Car } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary border-t border-border py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Car className="h-5 w-5 text-primary" />
          <span className="font-bold text-secondary-foreground">Nat<span className="text-primary">CNH</span></span>
        </div>
        <p className="text-secondary-foreground/40 text-sm">
          © {new Date().getFullYear()} NatCNH — Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
