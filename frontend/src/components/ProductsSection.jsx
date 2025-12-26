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
      className="group rounded-3xl overflow-hidden transition-all duration-300 hover-lift"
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
            className="absolute top-3 left-3 px-3 py-1 font-semibold text-xs rounded-full"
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
      <div className="p-4">
        <p className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--text-light)' }}>
          {product.brand}
        </p>
        <h3 className="font-semibold mt-1 line-clamp-2" style={{ color: 'var(--text-primary)' }}>
          {product.name}
        </h3>
        <p className="text-sm mt-1" style={{ color: 'var(--text-light)' }}>
          {product.weight}
        </p>

        {/* Price */}
        <div className="mt-3">
          {product.originalPrice && (
            <p className="text-sm line-through" style={{ color: 'var(--text-light)' }}>
              R$ {product.originalPrice.toFixed(2)}
            </p>
          )}
          <p className="text-xl font-bold" style={{ color: 'var(--brand-dark)' }}>
            R$ {product.price.toFixed(2)}
          </p>
        </div>

        {/* CTA Button */}
        <Button
          onClick={handleBuyClick}
          className="w-full mt-4 flex items-center justify-center gap-2 rounded-full py-3 font-semibold transition-all hover:scale-105"
          style={{ 
            backgroundColor: 'var(--brand-primary)', 
            color: 'var(--brand-dark)'
          }}
        >
          <MessageCircle className="w-4 h-4" />
          <span>Comprar pelo WhatsApp</span>
        </Button>
      </div>
    </div>
  );
};

const ProductsSection = ({ title, subtitle, products, id }) => {
  return (
    <section id={id} className="py-16 md:py-20" style={{ backgroundColor: 'var(--bg-card)' }}>
      <div className="container-main">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <h2 className="display-medium">{title}</h2>
            {subtitle && (
              <p className="body-large mt-2">{subtitle}</p>
            )}
          </div>
          <Button
            variant="outline"
            className="flex items-center gap-2 rounded-full px-6 py-2.5 font-semibold self-start md:self-auto"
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

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
