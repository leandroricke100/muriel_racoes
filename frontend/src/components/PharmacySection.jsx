import React from 'react';
import { AlertTriangle, MessageCircle, Pill, ShieldCheck } from 'lucide-react';
import { Button } from './ui/button';
import { getWhatsAppLink } from '../data/mock';

const PharmacySection = () => {
  const handleConsultClick = () => {
    window.open(getWhatsAppLink('Olá! Gostaria de consultar a disponibilidade de medicamentos.'), '_blank');
  };

  const pharmacyItems = [
    { name: 'Antipulgas e Carrapatos', icon: ShieldCheck },
    { name: 'Vermífugos', icon: Pill },
    { name: 'Suplementos Vitamínicos', icon: Pill },
    { name: 'Medicamentos Diversos', icon: Pill }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 overflow-hidden" style={{ backgroundColor: 'var(--bg-page)' }}>
      <div className="container-main">
        <div className="rounded-2xl sm:rounded-3xl overflow-hidden" style={{ backgroundColor: 'var(--bg-card)' }}>
          <div className="grid lg:grid-cols-2">
            {/* Content */}
            <div className="p-6 sm:p-8 md:p-12 lg:p-16">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div 
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: 'var(--brand-primary)' }}
                >
                  <Pill className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: 'var(--brand-dark)' }} />
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>Farmácia Pet</h2>
              </div>

              <p className="body-large mb-4 sm:mb-6">
                Medicamentos, suplementos e produtos de saúde para o bem-estar do seu pet.
              </p>

              {/* Warning Box */}
              <div 
                className="flex items-start gap-3 p-3 sm:p-4 rounded-xl sm:rounded-2xl mb-6 sm:mb-8"
                style={{ backgroundColor: '#FEF3C7' }}
              >
                <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#D97706' }} />
                <p className="text-xs sm:text-sm" style={{ color: '#92400E' }}>
                  <strong>Importante:</strong> Medicamentos devem ser usados com orientação veterinária. 
                  Consulte sempre um profissional.
                </p>
              </div>

              {/* Items Grid */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-6 sm:mb-8">
                {pharmacyItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div 
                      key={index}
                      className="flex items-center gap-2 p-2.5 sm:p-3 rounded-lg sm:rounded-xl"
                      style={{ backgroundColor: 'var(--bg-subtle)' }}
                    >
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" style={{ color: 'var(--brand-hover)' }} />
                      <span className="text-xs sm:text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                        {item.name}
                      </span>
                    </div>
                  );
                })}
              </div>

              <Button
                onClick={handleConsultClick}
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full px-6 sm:px-8 py-3 sm:py-4 font-semibold text-sm sm:text-base transition-all hover:scale-105"
                style={{ 
                  backgroundColor: 'var(--brand-dark)', 
                  color: 'white'
                }}
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Consultar no WhatsApp</span>
              </Button>
            </div>

            {/* Image */}
            <div className="relative hidden lg:block">
              <img
                src="https://images.pexels.com/photos/5726794/pexels-photo-5726794.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Farmácia Pet"
                className="w-full h-full object-cover"
              />
              <div 
                className="absolute inset-0"
                style={{ background: 'linear-gradient(90deg, var(--bg-card) 0%, transparent 30%)' }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PharmacySection;
