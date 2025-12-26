import React from 'react';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data/mock';

const TestimonialsSection = () => {
  return (
    <section className="py-16 md:py-20" style={{ backgroundColor: 'var(--bg-page)' }}>
      <div className="container-main">
        <div className="text-center mb-12">
          <h2 className="display-medium">O que nossos clientes dizem</h2>
          <p className="body-large mt-4 max-w-2xl mx-auto">
            A satisfação dos nossos clientes é nossa maior recompensa.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="relative p-6 md:p-8 rounded-3xl transition-all duration-300 hover-lift"
              style={{ 
                backgroundColor: 'var(--bg-card)',
                boxShadow: '0 2px 12px rgba(0, 69, 52, 0.08)',
                animationDelay: `${index * 0.15}s`
              }}
            >
              {/* Quote Icon */}
              <div 
                className="absolute -top-4 -left-2 w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: 'var(--brand-primary)' }}
              >
                <Quote className="w-5 h-5" style={{ color: 'var(--brand-dark)' }} />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4 mt-2">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="w-5 h-5 fill-current" 
                    style={{ color: '#FBBF24' }} 
                  />
                ))}
              </div>

              {/* Text */}
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: 'var(--brand-dark)' }}
                >
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {testimonial.name}
                  </p>
                  <p className="text-sm" style={{ color: 'var(--text-light)' }}>
                    {testimonial.pet}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
