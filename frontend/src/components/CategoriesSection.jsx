import React from 'react';
import { Dog, Cat, Fish, Bird, Rabbit, Pill } from 'lucide-react';
import { categories, getWhatsAppLink } from '../data/mock';

const iconMap = { Dog, Cat, Fish, Bird, Rabbit, Pill };

const CategoriesSection = () => {
  const handleCategoryClick = (category) => {
    window.open(getWhatsAppLink(category.whatsappMessage), '_blank');
  };

  return (
    <section id="categorias" className="py-16 md:py-20" style={{ backgroundColor: 'var(--bg-card)' }}>
      <div className="container-main">
        <div className="text-center mb-12">
          <h2 className="display-medium">Escolha por Espécie</h2>
          <p className="body-large mt-4 max-w-2xl mx-auto">
            Encontre tudo que seu pet precisa. Clique e fale direto no WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category, index) => {
            const Icon = iconMap[category.icon];
            return (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category)}
                className="group relative overflow-hidden rounded-3xl transition-all duration-300 hover-lift"
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  backgroundColor: 'var(--bg-page)'
                }}
              >
                <div className="aspect-square relative">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div 
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                  ></div>
                  
                  {/* Icon Badge */}
                  <div 
                    className="absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{ backgroundColor: 'var(--brand-primary)' }}
                  >
                    {Icon && <Icon className="w-5 h-5" style={{ color: 'var(--brand-dark)' }} />}
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-bold text-lg">{category.name}</h3>
                    <p className="text-white/80 text-sm mt-1 hidden sm:block">{category.description}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
