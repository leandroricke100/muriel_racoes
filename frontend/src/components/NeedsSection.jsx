import React, { useState } from 'react';
import { Baby, User, Heart, Scale } from 'lucide-react';
import { Button } from './ui/button';
import { needsFilters, getWhatsAppLink } from '../data/mock';

const iconMap = { Baby, User, Heart, Scale };

const NeedsSection = () => {
  const [activeFilters, setActiveFilters] = useState({
    idade: null,
    porte: null,
    condicao: null,
    tipo: null
  });

  const handleFilterClick = (filterType, filterId) => {
    setActiveFilters(prev => ({
      ...prev,
      [filterType]: prev[filterType] === filterId ? null : filterId
    }));
  };

  const getSelectedFiltersMessage = () => {
    const selected = [];
    if (activeFilters.idade) selected.push(`Idade: ${activeFilters.idade}`);
    if (activeFilters.porte) selected.push(`Porte: ${activeFilters.porte}`);
    if (activeFilters.condicao) selected.push(`Condição: ${activeFilters.condicao}`);
    if (activeFilters.tipo) selected.push(`Tipo: ${activeFilters.tipo}`);
    
    if (selected.length > 0) {
      return `Olá! Estou procurando ração com as seguintes características: ${selected.join(', ')}`;
    }
    return 'Olá! Preciso de ajuda para escolher a ração ideal para meu pet.';
  };

  const handleSearch = () => {
    window.open(getWhatsAppLink(getSelectedFiltersMessage()), '_blank');
  };

  const filterSections = [
    { key: 'idade', title: 'Por Idade', items: needsFilters.idade },
    { key: 'porte', title: 'Por Porte', items: needsFilters.porte },
    { key: 'condicao', title: 'Por Necessidade', items: needsFilters.condicao },
    { key: 'tipo', title: 'Por Tipo de Ração', items: needsFilters.tipo }
  ];

  return (
    <section className="py-16 md:py-20" style={{ backgroundColor: 'var(--bg-page)' }}>
      <div className="container-main">
        <div className="text-center mb-12">
          <h2 className="display-medium">Compre por Necessidade</h2>
          <p className="body-large mt-4 max-w-2xl mx-auto">
            Selecione as características do seu pet e encontre a ração perfeita.
          </p>
        </div>

        <div 
          className="rounded-3xl p-6 md:p-8 lg:p-10"
          style={{ backgroundColor: 'var(--bg-card)', boxShadow: '0 4px 20px rgba(0, 69, 52, 0.08)' }}
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filterSections.map((section) => (
              <div key={section.key}>
                <h3 className="font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
                  {section.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {section.items.map((item) => {
                    const isActive = activeFilters[section.key] === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleFilterClick(section.key, item.id)}
                        className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
                        style={{
                          backgroundColor: isActive ? 'var(--brand-primary)' : 'var(--bg-subtle)',
                          color: isActive ? 'var(--brand-dark)' : 'var(--text-secondary)',
                          transform: isActive ? 'scale(1.05)' : 'scale(1)'
                        }}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t" style={{ borderColor: 'var(--border-light)' }}>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm" style={{ color: 'var(--text-light)' }}>
                {Object.values(activeFilters).filter(Boolean).length > 0 
                  ? `${Object.values(activeFilters).filter(Boolean).length} filtro(s) selecionado(s)`
                  : 'Selecione os filtros desejados'
                }
              </p>
              <Button
                onClick={handleSearch}
                className="rounded-full px-8 py-3 font-semibold transition-all hover:scale-105"
                style={{ 
                  backgroundColor: 'var(--brand-dark)', 
                  color: 'white'
                }}
              >
                Buscar no WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NeedsSection;
