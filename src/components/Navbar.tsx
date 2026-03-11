import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Menu, X, Car } from "lucide-react";

export function Navbar() {
  const { user, isAdmin, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-secondary/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Car className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold text-secondary-foreground">
            Nat<span className="text-primary">CNH</span>
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            to="/"
            className="text-secondary-foreground/80 hover:text-primary transition-colors text-sm font-medium"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Início
          </Link>
          <a
            href="/#instrutora"
            className="text-secondary-foreground/80 hover:text-primary transition-colors text-sm font-medium"
          >
            Instrutora
          </a>
          <a
            href="/#planos"
            className="text-secondary-foreground/80 hover:text-primary transition-colors text-sm font-medium"
          >
            Planos
          </a>
          <a
            href="/#depoimentos"
            className="text-secondary-foreground/80 hover:text-primary transition-colors text-sm font-medium"
          >
            Depoimentos
          </a>
          <a
            href="/#faq"
            className="text-secondary-foreground/80 hover:text-primary transition-colors text-sm font-medium"
          >
            FAQ
          </a>
          <a
            href="/#contato"
            className="text-secondary-foreground/80 hover:text-primary transition-colors text-sm font-medium"
          >
            Contato
          </a>
          {user ? (
            <>
              <Link to={isAdmin ? "/admin" : "/dashboard"}>
                <Button variant="hero" size="sm">
                  {isAdmin ? "Painel Admin" : "Área do Aluno"}
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSignOut}
                className="text-secondary-foreground/70"
              >
                Sair
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-secondary-foreground/80"
                >
                  Entrar
                </Button>
              </Link>
              <Link to="/cadastro">
                <Button variant="hero" size="sm">
                  Cadastre-se
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-secondary-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-secondary border-t border-border px-4 py-4 space-y-3">
          <Link
            to="/"
            className="block text-secondary-foreground/80 py-2"
            onClick={() => {
              setMobileOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Início
          </Link>
          <a
            href="/#instrutora"
            className="block text-secondary-foreground/80 py-2"
            onClick={() => setMobileOpen(false)}
          >
            Instrutora
          </a>
          <a
            href="/#planos"
            className="block text-secondary-foreground/80 py-2"
            onClick={() => setMobileOpen(false)}
          >
            Planos
          </a>
          <a
            href="/#depoimentos"
            className="block text-secondary-foreground/80 py-2"
            onClick={() => setMobileOpen(false)}
          >
            Depoimentos
          </a>
          <a
            href="/#faq"
            className="block text-secondary-foreground/80 py-2"
            onClick={() => setMobileOpen(false)}
          >
            FAQ
          </a>
          <a
            href="/#contato"
            className="block text-secondary-foreground/80 py-2"
            onClick={() => setMobileOpen(false)}
          >
            Contato
          </a>
          {user ? (
            <>
              <Link
                to={isAdmin ? "/admin" : "/dashboard"}
                onClick={() => setMobileOpen(false)}
              >
                <Button variant="hero" className="w-full">
                  {isAdmin ? "Painel Admin" : "Área do Aluno"}
                </Button>
              </Link>
              <Button
                variant="ghost"
                className="w-full"
                onClick={() => {
                  handleSignOut();
                  setMobileOpen(false);
                }}
              >
                Sair
              </Button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMobileOpen(false)}>
                <Button variant="ghost" className="w-full">
                  Entrar
                </Button>
              </Link>
              <Link to="/cadastro" onClick={() => setMobileOpen(false)}>
                <Button variant="hero" className="w-full">
                  Cadastre-se
                </Button>
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
