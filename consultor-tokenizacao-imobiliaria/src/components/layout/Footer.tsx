import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-surface-bright/20 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1280px]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 group inline-flex">
              <div className="w-8 h-8 rounded-sm bg-outline flex items-center justify-center">
                <span className="text-surface font-heading font-bold text-lg leading-none">E</span>
              </div>
              <span className="font-heading font-bold text-on-surface text-xl tracking-tight">
                EstateChain
              </span>
            </Link>
            <p className="text-on-surface-variant font-sans text-sm max-w-sm mb-6">
              A ponte entre o mercado imobiliário tradicional e a fronteira das finanças descentralizadas. Soluções institucionais de tokenização.
            </p>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold text-on-surface mb-4">Serviços</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-on-surface-variant hover:text-outline text-sm font-sans transition-colors">
                  Estruturação Jurídica
                </Link>
              </li>
              <li>
                <Link href="#" className="text-on-surface-variant hover:text-outline text-sm font-sans transition-colors">
                  Emissão de Tokens
                </Link>
              </li>
              <li>
                <Link href="#" className="text-on-surface-variant hover:text-outline text-sm font-sans transition-colors">
                  Liquidez e Mercado Secundário
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-on-surface mb-4">Empresa</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-on-surface-variant hover:text-outline text-sm font-sans transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="#" className="text-on-surface-variant hover:text-outline text-sm font-sans transition-colors">
                  Cases de Sucesso
                </Link>
              </li>
              <li>
                <Link href="#" className="text-on-surface-variant hover:text-outline text-sm font-sans transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-surface-bright/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-on-surface-variant text-xs font-sans">
            &copy; {new Date().getFullYear()} EstateChain Consultoria em Tokenização Imobiliária. Todos os direitos reservados.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-on-surface-variant hover:text-outline text-xs font-mono uppercase tracking-widest">
              Termos de Uso
            </Link>
            <Link href="#" className="text-on-surface-variant hover:text-outline text-xs font-mono uppercase tracking-widest">
              Privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
