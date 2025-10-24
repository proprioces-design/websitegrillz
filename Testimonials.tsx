import React from 'react';
import { Icon } from './Icons';

const TestimonialCard: React.FC<{ quote: string; author: string; }> = ({ quote, author }) => (
    <div className="bg-dark-gray p-10 border border-cream/10 transition-all duration-500 ease-in-out hover:-translate-y-3 hover:shadow-2xl hover:shadow-black/70" style={{clipPath: 'polygon(0% 0%, 100% 5%, 100% 100%, 5% 95%)'}}>
        <Icon name="quote-right" className="text-4xl text-cream/60 mb-6" />
        <p className="font-serif text-lg italic mb-6 text-cream/90 leading-relaxed">"{quote}"</p>
        <p className="text-xs uppercase tracking-[2px] font-semibold text-light-gray">{author}</p>
    </div>
);

export const Testimonials: React.FC = () => {
    return (
        <section id="testimonianze" className="py-24 md:py-32 px-4 md:px-8 lg:px-16 bg-black">
            <div className="text-center mb-20 md:mb-24">
                <p className="text-sm tracking-[8px] uppercase text-light-gray mb-8">IL LUSSO SECONDO I CLIENTI</p>
                <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light uppercase text-cream tracking-tight relative inline-block">
                    Recensioni
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-24 h-0.5 bg-cream"></span>
                </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 max-w-7xl mx-auto">
                <TestimonialCard 
                    quote="La qualità del platino è ineguagliabile. Il fit è perfetto, non sembra nemmeno di indossarli. Un vero pezzo di alta gioielleria."
                    author="MARCO R. - MILANO"
                />
                 <TestimonialCard 
                    quote="Ho apprezzato la discrezione e la professionalità. Il design personalizzato è andato oltre ogni mia aspettativa. Cinque stelle non bastano."
                    author="ELENA V. - ROMA"
                />
                 <TestimonialCard 
                    quote="Prodotto esclusivo e unico. L'attenzione ai dettagli è impressionante. Consiglio ICEGRILLZ a chiunque cerchi il massimo del lusso."
                    author="LUCA M. - TORINO"
                />
            </div>
        </section>
    );
};
