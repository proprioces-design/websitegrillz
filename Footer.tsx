import React from 'react';

const SocialLink: React.FC<{ icon: string; href: string }> = ({ icon, href }) => (
    <a href={href} aria-label={icon} className="text-xl text-cream/50 transition-all duration-300 hover:text-cream hover:scale-125 hover:text-shadow-md hover:shadow-cream/30">
        <i className={`fab fa-${icon}`}></i>
    </a>
);

export const Footer: React.FC = () => {
    return (
        <footer id="contatti" className="bg-dark-gray py-16 md:py-24 px-4 md:px-8 lg:px-16 text-center border-t-2 border-cream/5">
             <a href="#" className="font-serif text-3xl md:text-4xl font-light tracking-[12px] uppercase text-cream mb-12 inline-block" style={{textShadow: '0 0 15px var(--gold-shine)'}}>
                ICEGRILLZ
            </a>
            <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-12 border-y border-cream/10 py-8">
                 <a href="#prodotti" className="text-xs uppercase tracking-[4px] text-cream/70 hover:text-cream">Collezione</a>
                 <a href="#artigianato" className="text-xs uppercase tracking-[4px] text-cream/70 hover:text-cream">Processo</a>
                 <a href="#contatti" className="text-xs uppercase tracking-[4px] text-cream/70 hover:text-cream">Appuntamenti</a>
                 <a href="#" className="text-xs uppercase tracking-[4px] text-cream/70 hover:text-cream">Privacy</a>
                 <a href="#" className="text-xs uppercase tracking-[4px] text-cream/70 hover:text-cream">Termini</a>
            </nav>
            <div className="flex justify-center gap-8 mb-10">
                <SocialLink icon="instagram" href="#" />
                <SocialLink icon="facebook" href="#" />
                <SocialLink icon="twitter" href="#" />
                <SocialLink icon="youtube" href="#" />
            </div>
            <p className="text-sm text-light-gray tracking-wider font-light">
                &copy; {new Date().getFullYear()} ICEGRILLZ. Tutti i diritti riservati. Refined Luxury.
            </p>
        </footer>
    );
};
