import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import {
  Car,
  Menu,
  User as UserIcon,
  GraduationCap,
  Image,
  MessageSquare,
  HelpCircle,
  Phone,
  LogOut,
  LayoutDashboard,
  Shield,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

const navLinks = [
  { label: "Instrutora", href: "/#instrutora", icon: GraduationCap },
  { label: "Planos", href: "/#planos", icon: LayoutDashboard },
  { label: "Galeria", href: "/#galeria", icon: Image },
  { label: "Depoimentos", href: "/#depoimentos", icon: MessageSquare },
  { label: "FAQ", href: "/#faq", icon: HelpCircle },
  { label: "Contato", href: "/#contato", icon: Phone },
];

function getUserInitials(user: { user_metadata?: { full_name?: string }; email?: string } | null) {
  const name = user?.user_metadata?.full_name;
  if (name) {
    return name
      .split(" ")
      .slice(0, 2)
      .map((w: string) => w[0])
      .join("")
      .toUpperCase();
  }
  return user?.email?.[0]?.toUpperCase() ?? "U";
}

export function Navbar() {
  const { user, isAdmin, signOut } = useAuth();
  const [sheetOpen, setSheetOpen] = useState(false);
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const initials = getUserInitials(user);
  const displayName = user?.user_metadata?.full_name || "Usuário";
  const displayEmail = user?.email || "";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-secondary/80 backdrop-blur-md border-b border-border transition-colors">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <Car className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold text-secondary-foreground">
            Nat<span className="text-primary">CNH</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          <Link
            to="/"
            className="px-3 py-2 text-sm font-medium text-secondary-foreground/80 hover:text-primary transition-colors rounded-md hover:bg-secondary-foreground/5"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Início
          </Link>

          {navLinks.map((link) => (
            <Tooltip key={link.href}>
              <TooltipTrigger asChild>
                <a
                  href={link.href}
                  className="p-2 text-secondary-foreground/60 hover:text-primary transition-colors rounded-md hover:bg-secondary-foreground/5"
                >
                  <link.icon className="h-4 w-4" />
                </a>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="bg-secondary text-secondary-foreground border-border">
                {link.label}
              </TooltipContent>
            </Tooltip>
          ))}

          <div className="w-px h-6 bg-border mx-2" />

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <Avatar className="h-8 w-8 border-2 border-primary/50">
                    <AvatarFallback className="bg-primary text-primary-foreground text-xs font-bold">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-3 py-2">
                  <p className="text-sm font-semibold text-foreground">{displayName}</p>
                  <p className="text-xs text-muted-foreground truncate">{displayEmail}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate("/perfil")}>
                  <UserIcon className="mr-2 h-4 w-4" />
                  Meu Perfil
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate(isAdmin ? "/admin" : "/dashboard")}>
                  {isAdmin ? <Shield className="mr-2 h-4 w-4" /> : <LayoutDashboard className="mr-2 h-4 w-4" />}
                  {isAdmin ? "Painel Admin" : "Dashboard"}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="text-destructive focus:text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  Sair
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <Button variant="ghost" size="sm" className="text-secondary-foreground/80">
                  Entrar
                </Button>
              </Link>
              <Link to="/cadastro">
                <Button variant="hero" size="sm">
                  Cadastre-se
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile trigger */}
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger asChild className="md:hidden">
            <button className="p-2 text-secondary-foreground">
              <Menu className="h-5 w-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 bg-secondary border-border p-0">
            <SheetHeader className="p-4 pb-0">
              <SheetTitle className="text-left text-secondary-foreground">
                <div className="flex items-center gap-2">
                  <Car className="h-5 w-5 text-primary" />
                  <span className="font-bold">
                    Nat<span className="text-primary">CNH</span>
                  </span>
                </div>
              </SheetTitle>
            </SheetHeader>

            {user && (
              <div className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border-2 border-primary/50">
                    <AvatarFallback className="bg-primary text-primary-foreground text-sm font-bold">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-secondary-foreground truncate">{displayName}</p>
                    <p className="text-xs text-muted-foreground truncate">{displayEmail}</p>
                  </div>
                </div>
                <Separator className="mt-3 bg-border" />
              </div>
            )}

            <div className="flex flex-col gap-1 px-2 py-2">
              <Link
                to="/"
                className="flex items-center gap-3 px-3 py-2.5 text-sm text-secondary-foreground/80 hover:text-primary hover:bg-secondary-foreground/5 rounded-md transition-colors"
                onClick={() => {
                  setSheetOpen(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Início
              </Link>

              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-3 px-3 py-2.5 text-sm text-secondary-foreground/80 hover:text-primary hover:bg-secondary-foreground/5 rounded-md transition-colors"
                  onClick={() => setSheetOpen(false)}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </a>
              ))}
            </div>

            <Separator className="mx-4 bg-border" />

            <div className="flex flex-col gap-1 px-2 py-2">
              {user ? (
                <>
                  <Link
                    to="/perfil"
                    className="flex items-center gap-3 px-3 py-2.5 text-sm text-secondary-foreground/80 hover:text-primary hover:bg-secondary-foreground/5 rounded-md transition-colors"
                    onClick={() => setSheetOpen(false)}
                  >
                    <UserIcon className="h-4 w-4" />
                    Meu Perfil
                  </Link>
                  <Link
                    to={isAdmin ? "/admin" : "/dashboard"}
                    className="flex items-center gap-3 px-3 py-2.5 text-sm text-secondary-foreground/80 hover:text-primary hover:bg-secondary-foreground/5 rounded-md transition-colors"
                    onClick={() => setSheetOpen(false)}
                  >
                    {isAdmin ? <Shield className="h-4 w-4" /> : <LayoutDashboard className="h-4 w-4" />}
                    {isAdmin ? "Painel Admin" : "Dashboard"}
                  </Link>
                  <button
                    className="flex items-center gap-3 px-3 py-2.5 text-sm text-destructive hover:bg-destructive/10 rounded-md transition-colors w-full text-left"
                    onClick={() => {
                      handleSignOut();
                      setSheetOpen(false);
                    }}
                  >
                    <LogOut className="h-4 w-4" />
                    Sair
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setSheetOpen(false)} className="px-2">
                    <Button variant="ghost" className="w-full justify-start">
                      Entrar
                    </Button>
                  </Link>
                  <Link to="/cadastro" onClick={() => setSheetOpen(false)} className="px-2">
                    <Button variant="hero" className="w-full">
                      Cadastre-se
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
