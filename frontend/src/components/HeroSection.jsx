import React from 'react';
import { MessageCircle, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { getWhatsAppLink } from '../data/mock';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: 'var(--bg-page)' }}>
      <div className="container-main py-12 md:py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="display-large animate-fade-in-up">
              Tudo para o seu pet, com atendimento rápido pelo{' '}
              <span style={{ color: 'var(--brand-hover)' }}>WhatsApp</span>
            </h1>
            
            <p className="body-large mt-6 max-w-lg mx-auto lg:mx-0 animate-fade-in-up-delay-1">
              Rações, medicamentos e acessórios para todas as fases da vida do seu pet. 
              Atendimento personalizado e preços justos.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center lg:justify-start animate-fade-in-up-delay-2">
              <Button
                onClick={() => window.open(getWhatsAppLink(), '_blank')}
                className="flex items-center justify-center gap-2 rounded-full px-8 py-4 font-bold text-lg transition-all hover:scale-105 animate-pulse-gentle"
                style={{ 
                  backgroundColor: 'var(--brand-primary)', 
                  color: 'var(--brand-dark)',
                  boxShadow: '0 4px 14px rgba(211, 255, 98, 0.4)'
                }}
              >
                <MessageCircle className="w-6 h-6" />
                <span>Falar agora no WhatsApp</span>
              </Button>
              
              <Button
                variant="outline"
                onClick={() => document.getElementById('categorias').scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center justify-center gap-2 rounded-full px-8 py-4 font-semibold text-lg transition-all hover:scale-105"
                style={{ 
                  borderColor: 'var(--brand-dark)',
                  color: 'var(--brand-dark)',
                  borderWidth: '2px'
                }}
              >
                <span>Ver Produtos</span>
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-center lg:justify-start gap-8 mt-10 animate-fade-in-up-delay-3">
              <div className="text-center">
                <p className="text-3xl font-bold" style={{ color: 'var(--brand-dark)' }}>500+</p>
                <p className="text-sm" style={{ color: 'var(--text-light)' }}>Clientes Felizes</p>
              </div>
              <div className="w-px h-12" style={{ backgroundColor: 'var(--border-medium)' }}></div>
              <div className="text-center">
                <p className="text-3xl font-bold" style={{ color: 'var(--brand-dark)' }}>1000+</p>
                <p className="text-sm" style={{ color: 'var(--text-light)' }}>Produtos</p>
              </div>
              <div className="w-px h-12" style={{ backgroundColor: 'var(--border-medium)' }}></div>
              <div className="text-center">
                <p className="text-3xl font-bold" style={{ color: 'var(--brand-dark)' }}>5</p>
                <p className="text-sm" style={{ color: 'var(--text-light)' }}>Anos de Mercado</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-fade-in-up-delay-1">
            <div 
              className="relative rounded-3xl overflow-hidden shadow-2xl"
              style={{ boxShadow: '0 25px 50px -12px rgba(0, 69, 52, 0.25)' }}
            >
              <img
                src="https://images.pexels.com/photos/2253275/pexels-photo-2253275.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Pet feliz - Golden Retriever"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              
              {/* Floating Card */}
              <div 
                className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl backdrop-blur-md"
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)' }}
              >
                <div className="flex items-center gap-3">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'var(--brand-primary)' }}
                  >
                    <MessageCircle className="w-6 h-6" style={{ color: 'var(--brand-dark)' }} />
                  </div>
                  <div>
                    <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>Atendimento Imediato</p>
                    <p className="text-sm" style={{ color: 'var(--text-light)' }}>Resposta em minutos pelo WhatsApp</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div 
              className="absolute -top-4 -right-4 w-24 h-24 rounded-full opacity-60"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            ></div>
            <div 
              className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full opacity-40"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
