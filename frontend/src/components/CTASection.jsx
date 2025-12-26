import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { getWhatsAppLink } from '../data/mock';

const CTASection = () => {
  return (
    <section className="py-20 md:py-28" style={{ backgroundColor: 'var(--bg-page)' }}>
      <div className="container-main">
        <div 
          className="relative rounded-3xl overflow-hidden p-8 md:p-12 lg:p-16 text-center"
          style={{ 
            backgroundColor: 'var(--brand-dark)',
            boxShadow: '0 25px 50px -12px rgba(0, 69, 52, 0.35)'
          }}
        >
          {/* Decorative elements */}
          <div 
            className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-20 -translate-y-1/2 translate-x-1/2"
            style={{ backgroundColor: 'var(--brand-primary)' }}
          ></div>
          <div 
            className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-20 translate-y-1/2 -translate-x-1/2"
            style={{ backgroundColor: 'var(--brand-primary)' }}
          ></div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Precisa de ajuda para escolher
              <br />
              <span style={{ color: 'var(--brand-primary)' }}>o melhor produto?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-8">
              Nossa equipe está pronta para ajudar você a encontrar a ração, 
              medicamento ou acessório ideal para o seu pet.
            </p>

            <Button
              onClick={() => window.open(getWhatsAppLink(), '_blank')}
              className="inline-flex items-center gap-3 rounded-full px-10 py-5 font-bold text-lg transition-all hover:scale-105 animate-pulse-gentle"
              style={{ 
                backgroundColor: 'var(--brand-primary)', 
                color: 'var(--brand-dark)',
                boxShadow: '0 4px 20px rgba(211, 255, 98, 0.4)'
              }}
            >
              <MessageCircle className="w-6 h-6" />
              <span>Chamar no WhatsApp agora</span>
              <ArrowRight className="w-5 h-5" />
            </Button>

            <p className="mt-6 text-sm text-white/60">
              Resposta rápida • Atendimento personalizado • Sem compromisso
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
