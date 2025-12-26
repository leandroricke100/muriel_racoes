import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { getWhatsAppLink } from '../data/mock';

const CTASection = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20" style={{ backgroundColor: 'var(--bg-page)' }}>
      <div className="container-main">
        <div 
          className="relative rounded-2xl sm:rounded-3xl overflow-hidden p-6 sm:p-8 md:p-12 lg:p-16 text-center"
          style={{ 
            backgroundColor: 'var(--brand-dark)',
            boxShadow: '0 25px 50px -12px rgba(0, 69, 52, 0.35)'
          }}
        >
          {/* Decorative elements */}
          <div 
            className="absolute top-0 right-0 w-32 sm:w-48 md:w-64 h-32 sm:h-48 md:h-64 rounded-full opacity-20 -translate-y-1/2 translate-x-1/2"
            style={{ backgroundColor: 'var(--brand-primary)' }}
          ></div>
          <div 
            className="absolute bottom-0 left-0 w-24 sm:w-36 md:w-48 h-24 sm:h-36 md:h-48 rounded-full opacity-20 translate-y-1/2 -translate-x-1/2"
            style={{ backgroundColor: 'var(--brand-primary)' }}
          ></div>

          <div className="relative z-10">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 sm:mb-4">
              Precisa de ajuda para escolher
              <br className="hidden sm:block" />
              <span style={{ color: 'var(--brand-primary)' }}> o melhor produto?</span>
            </h2>
            
            <p className="text-sm sm:text-base md:text-lg text-white/80 max-w-2xl mx-auto mb-6 sm:mb-8 px-2">
              Nossa equipe está pronta para ajudar você a encontrar a ração, 
              medicamento ou acessório ideal para o seu pet.
            </p>

            <Button
              onClick={() => window.open(getWhatsAppLink(), '_blank')}
              className="inline-flex items-center gap-2 sm:gap-3 rounded-full px-6 sm:px-8 md:px-10 py-3 sm:py-4 font-bold text-sm sm:text-base md:text-lg transition-all hover:scale-105"
              style={{ 
                backgroundColor: 'var(--brand-primary)', 
                color: 'var(--brand-dark)',
                boxShadow: '0 4px 20px rgba(211, 255, 98, 0.4)'
              }}
            >
              <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
              <span>Chamar no WhatsApp</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 hidden sm:block" />
            </Button>

            <p className="mt-4 sm:mt-6 text-xs sm:text-sm text-white/60">
              Resposta rápida • Atendimento personalizado
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
