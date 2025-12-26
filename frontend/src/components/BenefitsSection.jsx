import React from 'react';
import { MessageCircle, HelpCircle, Heart, MapPin } from 'lucide-react';
import { benefits } from '../data/mock';

const iconMap = { MessageCircle, HelpCircle, Heart, MapPin };

const BenefitsSection = () => {
  return (
    <section className="py-16 md:py-20" style={{ backgroundColor: 'var(--bg-card)' }}>
      <div className="container-main">
        <div className="text-center mb-12">
          <h2 className="display-medium">Por que escolher a Muriel Rações?</h2>
          <p className="body-large mt-4 max-w-2xl mx-auto">
            Compromisso com a qualidade e o bem-estar do seu pet.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = iconMap[benefit.icon];
            return (
              <div
                key={benefit.id}
                className="group p-6 rounded-3xl transition-all duration-300 hover-lift text-center"
                style={{ 
                  backgroundColor: 'var(--bg-page)',
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110"
                  style={{ backgroundColor: 'var(--brand-primary)' }}
                >
                  {Icon && <Icon className="w-8 h-8" style={{ color: 'var(--brand-dark)' }} />}
                </div>
                <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--text-primary)' }}>
                  {benefit.title}
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
