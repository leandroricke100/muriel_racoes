import React from 'react';
import { MapPin, Phone, Clock, Instagram, Facebook } from 'lucide-react';
import { storeInfo, getWhatsAppLink } from '../data/mock';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--brand-dark)' }}>
      {/* Main Footer */}
      <div className="container-main py-8 sm:py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-4">
              <img 
                src={storeInfo.logo} 
                alt="Muriel Rações"
                className="w-10 h-10 rounded-full object-cover"
              />
              <span className="text-white font-bold text-lg">Muriel Rações</span>
            </a>
            <p className="text-white/70 text-xs sm:text-sm leading-relaxed mb-4">
              Sua loja de confiança para rações, medicamentos e acessórios pet.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              <a 
                href="#" 
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
              >
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
              >
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Contato</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li className="flex items-start gap-2 sm:gap-3">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-white/50 flex-shrink-0 mt-0.5" />
                <span className="text-white/70 text-xs sm:text-sm">
                  {storeInfo.address}<br />
                  {storeInfo.city}
                </span>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-white/50" />
                <a 
                  href={getWhatsAppLink()} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white/70 text-xs sm:text-sm hover:text-white transition-colors"
                >
                  {storeInfo.whatsapp}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Horário</h4>
            <ul className="space-y-1 sm:space-y-2">
              <li className="flex items-start gap-2 sm:gap-3">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-white/50 flex-shrink-0 mt-0.5" />
                <div className="text-white/70 text-xs sm:text-sm">
                  <p>{storeInfo.hours.weekdays}</p>
                  <p>{storeInfo.hours.saturday}</p>
                  <p>{storeInfo.hours.sunday}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Links Rápidos</h4>
            <ul className="space-y-1 sm:space-y-2">
              {['Cachorros', 'Gatos', 'Peixes', 'Pássaros', 'Roedores', 'Farmácia'].map((link) => (
                <li key={link}>
                  <a 
                    href="#categorias" 
                    className="text-white/70 text-xs sm:text-sm hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ backgroundColor: 'rgba(0,0,0,0.2)' }}>
        <div className="container-main py-3 sm:py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4">
            <p className="text-white/50 text-xs sm:text-sm text-center sm:text-left">
              © {new Date().getFullYear()} Muriel Rações
            </p>
            <p className="text-white/40 text-xs text-center sm:text-right">
              Site informativo. Compras via WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
