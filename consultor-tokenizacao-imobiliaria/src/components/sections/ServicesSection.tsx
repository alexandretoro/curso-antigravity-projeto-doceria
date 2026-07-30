"use client";

import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Building2, Coins, LineChart, ShieldCheck } from "lucide-react";

const services = [
  {
    title: "Estruturação Jurídica",
    description: "Adequação regulatória e emissão de tokens de acordo com as normas da CVM e diretrizes internacionais.",
    icon: ShieldCheck,
  },
  {
    title: "Emissão de Tokens",
    description: "Criação de Smart Contracts seguros na rede Ethereum ou Polygon para fracionamento do ativo imobiliário.",
    icon: Coins,
  },
  {
    title: "Gestão de Ativos",
    description: "Acompanhamento de rentabilidade, distribuição de dividendos automatizada e transparência para os cotistas.",
    icon: Building2,
  },
  {
    title: "Mercado Secundário",
    description: "Criação de liquidez com plataformas para compra e venda de tokens entre investidores qualificados.",
    icon: LineChart,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function ServicesSection() {
  return (
    <section id="solucoes" className="py-24 bg-surface relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1280px]">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="font-heading font-bold text-headline-md md:text-headline-lg text-on-surface mb-6">
            Nossas <span className="text-outline">Soluções</span>
          </h2>
          <p className="text-body-md text-on-surface-variant">
            Transformamos imóveis ilíquidos em ativos digitais fracionados, permitindo democratização do acesso e eficiência nas transações.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full group hover:border-tertiary/50 transition-colors duration-300">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-surface-bright flex items-center justify-center mb-4 group-hover:bg-surface-variant transition-colors">
                    <service.icon className="w-6 h-6 text-outline" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-on-surface-variant font-sans">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
