"use client";

import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-[90vh] flex items-center">
      {/* Background decorations */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-outline/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-outline/5 rounded-full blur-[120px]" />
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-[0.03]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1280px] relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-bright/50 border border-outline/30 mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-outline animate-pulse" />
              <span className="text-xs font-mono text-on-surface-variant uppercase tracking-widest">
                Consultoria Institucional
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-bold text-display-lg text-on-surface mb-6 md:text-[80px] leading-[1.1] tracking-tighter"
          >
            Engenharia de Blockchain e <br className="hidden md:block" />
            <span className="text-outline">
              Consultoria Estratégica
            </span>
            <br className="hidden md:block" /> para Real Estate
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-body-lg text-on-surface-variant max-w-2xl mb-10"
          >
            Desenvolvimento de smart contracts, arquitetura de protocolos e consultoria técnica especializada para tokenização de ativos físicos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button size="lg" className="w-full sm:w-auto">
              Agendar Consultoria
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              Conhecer Nossos Cases
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
