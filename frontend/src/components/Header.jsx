import React, { useState } from 'react';
import { Search, Menu, X, Dog, Cat, Fish, Bird, Rabbit, Pill, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { categories, getWhatsAppLink, trustBadges } from '../data/mock';
import * as LucideIcons from 'lucide-react';

const iconMap = {
  Dog, Cat, Fish, Bird, Rabbit, Pill,
  MessageCircle: LucideIcons.MessageCircle,
  MapPin: LucideIcons.MapPin,
  ShieldCheck: LucideIcons.ShieldCheck,
  CheckCircle: LucideIcons.CheckCircle
};

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const message = `Olá! Estou procurando por: ${searchQuery}`;
      window.open(getWhatsAppLink(message), '_blank');
    }
  };

  const handleCategoryClick = (category) => {
    window.open(getWhatsAppLink(category.whatsappMessage), '_blank');
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Main Header */}
      <div style={{ backgroundColor: 'var(--brand-dark)' }} className="py-3">
        <div className="container-main">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <a href="/" className="flex items-center gap-2 flex-shrink-0">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: 'var(--brand-primary)' }}
              >
                <Dog className="w-6 h-6" style={{ color: 'var(--brand-dark)' }} />
              </div>
              <span className="text-white font-bold text-lg hidden sm:block">Muriel Rações</span>
            </a>

            {/* Search Bar - Desktop */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Digite ração, marca, medicamento, antipulgas…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-full bg-white border-0 focus:ring-2"
                  style={{ '--tw-ring-color': 'var(--brand-primary)' }}
                />
              </div>
            </form>

            {/* CTA Button - Desktop */}
            <Button
              onClick={() => window.open(getWhatsAppLink(), '_blank')}
              className="hidden md:flex items-center gap-2 rounded-full px-6 py-2.5 font-semibold transition-all hover:scale-105"
              style={{ 
                backgroundColor: 'var(--brand-primary)', 
                color: 'var(--brand-dark)'
              }}
            >
              <MessageCircle className="w-5 h-5" />
              <span>Comprar pelo WhatsApp</span>
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="md:hidden mt-3">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Buscar produtos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2.5 w-full rounded-full bg-white border-0"
              />
            </div>
          </form>
        </div>
      </div>

      {/* Category Navigation - Desktop */}
      <nav style={{ backgroundColor: 'var(--bg-card)' }} className="hidden md:block border-b border-gray-100 shadow-sm">
        <div className="container-main">
          <div className="flex items-center justify-center gap-1 py-2">
            {categories.map((category) => {
              const Icon = iconMap[category.icon];
              return (
                <button
                  key={category.id}
                  onClick={() => handleCategoryClick(category)}
                  className="flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all hover:scale-105"
                  style={{ 
                    color: 'var(--text-primary)',
                    ':hover': { backgroundColor: 'var(--brand-primary)' }
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--brand-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  {Icon && <Icon className="w-5 h-5" />}
                  <span>{category.name}</span>
                </button>
              );
            })}          </div>
        </div>
      </nav>

      {/* Trust Bar */}
      <div style={{ backgroundColor: 'var(--bg-page)' }} className="hidden lg:block py-2 border-b border-gray-100">
        <div className="container-main">
          <div className="flex items-center justify-center gap-8">
            {trustBadges.map((badge, index) => {
              const Icon = iconMap[badge.icon];
              return (
                <div key={index} className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {Icon && <Icon className="w-4 h-4" style={{ color: 'var(--brand-hover)' }} />}
                  <span>{badge.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[120px] z-40" style={{ backgroundColor: 'var(--bg-card)' }}>
          <div className="container-main py-4">
            <div className="grid grid-cols-2 gap-3">
              {categories.map((category) => {
                const Icon = iconMap[category.icon];
                return (
                  <button
                    key={category.id}
                    onClick={() => {
                      handleCategoryClick(category);
                      setMobileMenuOpen(false);
                    }}
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl transition-all hover-lift"
                    style={{ backgroundColor: 'var(--bg-subtle)' }}
                  >
                    {Icon && <Icon className="w-8 h-8" style={{ color: 'var(--brand-dark)' }} />}
                    <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{category.name}</span>
                  </button>
                );
              })}
            </div>
            <Button
              onClick={() => window.open(getWhatsAppLink(), '_blank')}
              className="w-full mt-4 flex items-center justify-center gap-2 rounded-full py-4 font-semibold text-lg"
              style={{ 
                backgroundColor: 'var(--brand-primary)', 
                color: 'var(--brand-dark)'
              }}
            >
              <MessageCircle className="w-6 h-6" />
              <span>Comprar pelo WhatsApp</span>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
