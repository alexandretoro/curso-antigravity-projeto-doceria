import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/60 backdrop-blur-xl border-b border-surface-bright/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1280px]">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-sm bg-outline flex items-center justify-center shadow-[0_0_15px_rgba(148,163,184,0.1)] group-hover:shadow-[0_0_25px_rgba(148,163,184,0.3)] transition-shadow">
                <span className="text-surface font-heading font-bold text-lg leading-none">E</span>
              </div>
              <span className="font-heading font-bold text-on-surface text-xl tracking-tight hidden sm:block">
                EstateChain
              </span>
            </Link>
          </div>

          {/* Nav */}
          <nav className="hidden md:flex gap-8">
            <Link href="#solucoes" className="text-on-surface-variant hover:text-outline transition-colors font-sans text-sm font-medium">
              Soluções
            </Link>
            <Link href="#tecnologia" className="text-on-surface-variant hover:text-outline transition-colors font-sans text-sm font-medium">
              Tecnologia
            </Link>
            <Link href="#cases" className="text-on-surface-variant hover:text-outline transition-colors font-sans text-sm font-medium">
              Cases de Sucesso
            </Link>
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden lg:flex font-mono uppercase text-xs">
              Client Login
            </Button>
            <Button variant="primary" size="sm" className="hidden sm:flex">
              Agendar Consultoria
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
