import React from 'react';

const AnimatedBackground: React.FC = () => (
    <div className="absolute inset-0 bg-black z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cream/10 rounded-full filter blur-3xl animate-[pulse_8s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cream/5 rounded-full filter blur-3xl animate-[pulse_8s_ease-in-out_infinite_4s]"></div>
        {/* Particles */}
        {[...Array(5)].map((_, i) => (
             <div key={i} className="absolute top-full left-0 w-px h-px bg-cream rounded-full opacity-50" style={{
                left: `${i * 20 + 10}%`,
                animation: `particleFloat ${10 + i * 2}s linear infinite`,
                animationDelay: `${i * 2}s`
             }}></div>
        ))}
         <style>{`
            @keyframes particleFloat {
                0% { transform: translateY(0) translateX(0); opacity: 0; }
                50% { opacity: 0.7; }
                100% { transform: translateY(-100vh) translateX(50px); opacity: 0; }
            }
        `}</style>
    </div>
);


export const Hero: React.FC = () => {
    return (
        <section className="h-screen min-h-[700px] flex items-center justify-center relative overflow-hidden pt-24 px-4">
            <AnimatedBackground />
            <div className="text-center z-10 p-4">
                <p className="text-sm tracking-[10px] text-light-gray mb-10 uppercase animate-fadeInUp" style={{ animationDelay: '0.3s' }}>ICEGRILLZ STUDIO</p>
                <h1 
                    className="font-serif text-6xl md:text-8xl lg:text-[150px] font-light leading-none tracking-tight uppercase text-cream animate-fadeInUp" 
                    style={{ animationDelay: '0.6s', animation: 'fadeInUp 1s ease 0.6s forwards, textGlow 4s ease-in-out infinite alternate' }}
                >
                    Artigianato Orafo<br/>
                    <span className="italic font-medium tracking-normal">su Misura</span>
                </h1>
                <style>{`
                    @keyframes textGlow {
                        from { text-shadow: 0 0 15px rgba(245, 245, 220, 0.5); }
                        to { text-shadow: 0 0 30px rgba(245, 245, 220, 0.8); }
                    }
                    @keyframes fadeInUp {
                        to { opacity: 1; transform: translateY(0); }
                    }
                    .animate-fadeInUp {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                `}</style>

                <p className="max-w-3xl mx-auto text-sm md:text-base text-light-gray mt-12 mb-16 tracking-widest leading-loose font-light animate-fadeInUp" style={{ animationDelay: '0.9s' }}>
                    L'espressione definitiva del lusso personale. Ogni grillz è forgiato a mano dai nostri maestri orafi, combinando metalli preziosi e diamanti di altissima caratura per un gioiello unico.
                </p>
                <div className="flex flex-col md:flex-row gap-6 justify-center animate-fadeInUp" style={{ animationDelay: '1.2s' }}>
                     <button 
                        onClick={() => document.getElementById('prodotti')?.scrollIntoView({behavior: 'smooth'})} 
                        className="bg-cream text-black py-4 px-10 md:py-5 md:px-16 text-xs font-bold uppercase tracking-[5px] border-2 border-cream transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cream/30"
                     >
                        SCOPRI LA COLLEZIONE
                     </button>
                     <button className="bg-transparent text-cream py-4 px-10 md:py-5 md:px-16 text-xs font-bold uppercase tracking-[5px] border-2 border-cream relative overflow-hidden transition-all duration-300 ease-in-out hover:text-black z-0 group hover:-translate-y-2 hover:shadow-2xl hover:shadow-cream/20">
                        <span className="absolute top-0 left-0 w-full h-full bg-cream transform -translate-x-full transition-transform duration-500 ease-in-out group-hover:translate-x-0 z-[-1]"></span>
                        PRENOTA CONSULTAZIONE
                    </button>
                </div>
            </div>
        </section>
    );
};
