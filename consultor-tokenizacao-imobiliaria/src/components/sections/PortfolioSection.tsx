"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const cases = [
  {
    id: 1,
    title: "Edifício Infinity Towers",
    location: "São Paulo, SP",
    roi: "14.2% a.a.",
    tokens: "50,000",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=600",
    status: "Tokenizado",
  },
  {
    id: 2,
    title: "Residencial Neo Lux",
    location: "Rio de Janeiro, RJ",
    roi: "12.8% a.a.",
    tokens: "25,000",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=600",
    status: "Captação",
  },
  {
    id: 3,
    title: "Galpão Logístico Alpha",
    location: "Campinas, SP",
    roi: "16.5% a.a.",
    tokens: "100,000",
    image: "https://images.unsplash.com/photo-1586528116311-ad8ed7abe515?auto=format&fit=crop&q=80&w=600",
    status: "Tokenizado",
  },
];

export function PortfolioSection() {
  return (
    <section id="cases" className="py-24 bg-surface">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1280px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-heading font-bold text-headline-md md:text-headline-lg text-on-surface mb-6">
              Cases de <span className="text-outline">Sucesso</span>
            </h2>
            <p className="text-body-md text-on-surface-variant">
              Conheça os projetos reais que já foram estruturados pela nossa equipe. Ativos premium agora acessíveis através de frações digitais.
            </p>
          </div>
          <Button variant="outline">Ver Todos os Projetos</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cases.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="h-full group hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] transition-shadow">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-3 py-1 bg-surface-bright/80 backdrop-blur-md rounded-full text-xs font-mono font-medium text-outline border border-outline/30">
                      {project.status}
                    </span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-heading font-semibold text-headline-sm text-on-surface mb-1">
                    {project.title}
                  </h3>
                  <p className="text-sm font-sans text-on-surface-variant mb-6">
                    {project.location}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-surface-bright">
                    <div>
                      <p className="text-xs font-mono text-on-surface-variant mb-1">ROI Projetado</p>
                      <p className="font-heading font-semibold text-on-surface">{project.roi}</p>
                    </div>
                    <div>
                      <p className="text-xs font-mono text-on-surface-variant mb-1 uppercase">Total Tokens</p>
                      <p className="font-heading font-semibold text-on-surface">{project.tokens}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
