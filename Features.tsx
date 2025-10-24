import React from 'react';
import { Icon } from './Icons';

const FeatureItem: React.FC<{ icon: string; title: string; text: string; }> = ({ icon, title, text }) => (
    <div className="text-center p-10 bg-black border border-cream/10 transition-all duration-500 ease-in-out relative group hover:-translate-y-4 hover:bg-dark-gray hover:border-cream/30 hover:shadow-2xl hover:shadow-black/70 rounded-md">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-cream transition-all duration-500 group-hover:w-full"></div>
        <Icon name={icon} className="text-5xl mb-8 text-cream transition-transform duration-500 group-hover:scale-110" style={{textShadow: '0 0 15px var(--gold-shine)'}} />
        <h3 className="font-serif text-2xl mb-4 text-cream">{title}</h3>
        <p className="text-light-gray text-sm leading-relaxed">{text}</p>
    </div>
);

export const Features: React.FC = () => {
    return (
        <section id="artigianato" className="py-24 md:py-32 px-4 md:px-8 lg:px-16 bg-medium-gray border-y-2 border-cream/5">
             <div className="text-center mb-20 md:mb-24">
                <p className="text-sm tracking-[8px] uppercase text-light-gray mb-8">PERCHÉ ICEGRILLZ</p>
                <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light uppercase text-cream tracking-tight relative inline-block">
                    Artigianato
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-24 h-0.5 bg-cream"></span>
                </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 max-w-7xl mx-auto">
                <FeatureItem 
                    icon="hammer"
                    title="Perfezione Artigianale"
                    text="Ogni pezzo è rifinito a mano da maestri orafi con decenni di esperienza, garantendo una calzata impeccabile e una qualità eterna."
                />
                <FeatureItem 
                    icon="gem"
                    title="Materiali Certificati"
                    text="Utilizziamo solo oro 14K, 18K e platino, abbinati a diamanti e pietre preziose con certificazione di autenticità."
                />
                <FeatureItem 
                    icon="shield-alt"
                    title="Design Riservato"
                    text="Offriamo un servizio di design completamente personalizzato e riservato, curando ogni dettaglio, dall'idea al montaggio."
                />
            </div>
        </section>
    );
};
