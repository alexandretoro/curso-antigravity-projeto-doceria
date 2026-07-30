"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function ContactSection() {
  return (
    <section id="contato" className="py-24 bg-surface-container relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-surface-bright/20 skew-x-12 translate-x-1/4" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1280px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-heading font-bold text-headline-md md:text-headline-lg text-on-surface mb-6">
                Pronto para dar o próximo passo?
              </h2>
              <p className="text-body-lg text-on-surface-variant mb-8">
                Agende uma consultoria gratuita com nossos especialistas em tokenização imobiliária e descubra o potencial do seu ativo na Web3.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-outline/10 flex items-center justify-center border border-outline/30">
                    <span className="text-outline font-bold font-mono">01</span>
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-on-surface">Análise de Viabilidade</h4>
                    <p className="text-sm font-sans text-on-surface-variant">Estudo preliminar do seu projeto imobiliário.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-surface-bright flex items-center justify-center border border-surface-variant">
                    <span className="text-on-surface font-bold font-mono">02</span>
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-on-surface">Estruturação</h4>
                    <p className="text-sm font-sans text-on-surface-variant">Modelagem jurídica e tokenomics.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-surface p-8 rounded-xl border border-surface-bright/50 shadow-2xl relative overflow-hidden"
          >
            {/* Glossy highlight */}
            <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-white/[0.05] to-transparent pointer-events-none" />
            
            <h3 className="font-heading font-semibold text-headline-sm text-on-surface mb-6">Agendar Consultoria</h3>
            
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs font-mono text-on-surface-variant mb-1 uppercase tracking-wider">Nome Completo</label>
                <input 
                  type="text" 
                  className="w-full h-12 bg-surface-bright/50 border border-outline/30 rounded focus:border-tertiary focus:ring-1 focus:ring-tertiary text-on-surface px-4 font-sans transition-colors outline-none"
                  placeholder="Seu nome"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-on-surface-variant mb-1 uppercase tracking-wider">E-mail Corporativo</label>
                <input 
                  type="email" 
                  className="w-full h-12 bg-surface-bright/50 border border-outline/30 rounded focus:border-tertiary focus:ring-1 focus:ring-tertiary text-on-surface px-4 font-sans transition-colors outline-none"
                  placeholder="seu@email.com"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-on-surface-variant mb-1 uppercase tracking-wider">Mensagem</label>
                <textarea 
                  className="w-full h-24 bg-surface-bright/50 border border-outline/30 rounded focus:border-tertiary focus:ring-1 focus:ring-tertiary text-on-surface px-4 py-3 font-sans transition-colors outline-none resize-none"
                  placeholder="Fale brevemente sobre o seu projeto..."
                ></textarea>
              </div>
              <Button type="submit" className="w-full mt-2">
                Solicitar Contato
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
