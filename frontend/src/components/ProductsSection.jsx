import React from 'react';
import { MessageCircle, ShoppingBag } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { getWhatsAppLink } from '../data/mock';

const ProductCard = ({ product }) => {
  const handleBuyClick = () => {
    const message = `Olá! Tenho interesse no produto: ${product.brand} ${product.name} (${product.weight}) - R$ ${product.price.toFixed(2)}`;
    window.open(getWhatsAppLink(message), '_blank');
  };

  return (
    <div 
      className="group rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-300 hover-lift"
      style={{ 
        backgroundColor: 'var(--bg-card)',
        boxShadow: '0 2px 8px rgba(0, 69, 52, 0.08)'
      }}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {product.badge && (
          <Badge 
            className="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 py-0.5 sm:px-3 sm:py-1 font-semibold text-xs rounded-full"
            style={{ 
              backgroundColor: product.badge.includes('OFF') ? '#EF4444' : 'var(--brand-primary)',
              color: product.badge.includes('OFF') ? 'white' : 'var(--brand-dark)'
            }}
          >
            {product.badge}
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4">
        <p className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--text-light)' }}>
          {product.brand}
        </p>
        <h3 className="font-semibold mt-1 text-sm sm:text-base line-clamp-2" style={{ color: 'var(--text-primary)' }}>
          {product.name}
        </h3>
        <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-light)' }}>
          {product.weight}
        </p>

        {/* Price */}
        <div className="mt-2 sm:mt-3">
          {product.originalPrice && (
            <p className="text-xs sm:text-sm line-through" style={{ color: 'var(--text-light)' }}>
              R$ {product.originalPrice.toFixed(2)}
            </p>
          )}
          <p className="text-lg sm:text-xl font-bold" style={{ color: 'var(--brand-dark)' }}>
            R$ {product.price.toFixed(2)}
          </p>
        </div>

        {/* CTA Button */}
        <Button
          onClick={handleBuyClick}
          className="w-full mt-3 sm:mt-4 flex items-center justify-center gap-1.5 sm:gap-2 rounded-full py-2.5 sm:py-3 font-semibold text-xs sm:text-sm transition-all hover:scale-105"
          style={{ 
            backgroundColor: 'var(--brand-primary)', 
            color: 'var(--brand-dark)'
          }}
        >
          <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
          <span className="truncate">Comprar</span>
        </Button>
      </div>
    </div>
  );
};

const ProductsSection = ({ title, subtitle, products, id, loading }) => {
  if (loading) {
    return (
      <section id={id} className="py-12 sm:py-16 md:py-20" style={{ backgroundColor: 'var(--bg-card)' }}>
        <div className="container-main">
          <div className="text-center py-12">
            <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin mx-auto" style={{ borderColor: 'var(--brand-dark)', borderTopColor: 'transparent' }}></div>
            <p className="mt-4" style={{ color: 'var(--text-light)' }}>Carregando produtos...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id={id} className="py-12 sm:py-16 md:py-20" style={{ backgroundColor: 'var(--bg-card)' }}>
      <div className="container-main">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <h2 className="display-medium">{title}</h2>
            {subtitle && (
              <p className="body-large mt-2">{subtitle}</p>
            )}
          </div>
          <Button
            variant="outline"
            className="flex items-center gap-2 rounded-full px-4 sm:px-6 py-2 sm:py-2.5 font-semibold self-start text-sm"
            style={{ 
              borderColor: 'var(--brand-dark)',
              color: 'var(--brand-dark)',
              borderWidth: '2px'
            }}
            onClick={() => window.open(getWhatsAppLink('Olá! Gostaria de ver todos os produtos disponíveis.'), '_blank')}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Ver Todos</span>
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
