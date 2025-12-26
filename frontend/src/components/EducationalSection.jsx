import React from 'react';
import { BookOpen, Heart, Fish, ArrowRight } from 'lucide-react';
import { educationalContent, getWhatsAppLink } from '../data/mock';

const iconMap = { BookOpen, Heart, Fish };

const EducationalSection = () => {
  const handleContentClick = (title) => {
    window.open(getWhatsAppLink(`Olá! Gostaria de saber mais sobre: ${title}`), '_blank');
  };

  return (
    <section className="py-16 md:py-20" style={{ backgroundColor: 'var(--bg-card)' }}>
      <div className="container-main">
        <div className="text-center mb-12">
          <h2 className="display-medium">Conteúdo Educativo</h2>
          <p className="body-large mt-4 max-w-2xl mx-auto">
            Dicas e informações para cuidar melhor do seu pet.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {educationalContent.map((content, index) => {
            const Icon = iconMap[content.icon];
            return (
              <button
                key={content.id}
                onClick={() => handleContentClick(content.title)}
                className="group p-6 rounded-3xl text-left transition-all duration-300 hover-lift"
                style={{ 
                  backgroundColor: 'var(--bg-page)',
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                  style={{ backgroundColor: 'var(--brand-primary)' }}
                >
                  {Icon && <Icon className="w-7 h-7" style={{ color: 'var(--brand-dark)' }} />}
                </div>
                
                <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--text-primary)' }}>
                  {content.title}
                </h3>
                <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
                  {content.description}
                </p>
                
                <div 
                  className="flex items-center gap-2 text-sm font-semibold transition-all duration-300 group-hover:gap-3"
                  style={{ color: 'var(--brand-hover)' }}
                >
                  <span>Saber mais</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EducationalSection;
