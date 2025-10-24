import React, { useState } from 'react';
import { Product } from '../types';

interface ProductCardProps {
    product: Product;
    onAddToCart: (product: Product, quantity: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
    const [frame, setFrame] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [startFrame, setStartFrame] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [showQuantitySelector, setShowQuantitySelector] = useState(false);

    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        setIsDragging(true);
        setStartX(e.pageX);
        setStartFrame(frame);
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isDragging) return;
        const deltaX = e.pageX - startX;
        const frameChange = Math.round(deltaX / 15); // Adjust sensitivity
        let newFrame = (startFrame - frameChange) % product.images.length;
        if (newFrame < 0) newFrame += product.images.length;
        setFrame(newFrame);
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };
    
    const handleAddToCartClick = () => {
      onAddToCart(product, quantity);
      setShowQuantitySelector(false);
      setQuantity(1); // Reset for next time
    };

    return (
        <div className="bg-dark-gray border border-cream/10 transition-all duration-700 ease-in-out hover:-translate-y-5 hover:scale-[1.02] hover:border-cream/50 hover:shadow-2xl hover:shadow-black/80 relative overflow-hidden group flex flex-col">
            <div 
                className="relative w-full h-[350px] md:h-[450px] overflow-hidden bg-gradient-to-br from-black to-medium-gray select-none"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
            >
                <div className="absolute top-6 right-6 bg-cream text-black py-2 px-5 text-xs font-bold uppercase tracking-[4px] z-10 shadow-md shadow-black/20" 
                     style={{clipPath: 'polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)'}}>
                    {product.badge}
                </div>
                <div className="w-full h-full flex items-center justify-center text-8xl md:text-9xl text-cream/50 transition-colors duration-300 group-hover:text-cream/80">
                    {product.images[frame]}
                </div>
                <div className="absolute bottom-2 left-0 right-0 text-center text-xs text-cream/50 uppercase tracking-widest z-10 pointer-events-none">
                    Trascina per ruotare
                </div>
            </div>
            <div className="p-8 md:p-10 flex flex-col flex-grow">
                <p className="text-xs text-light-gray tracking-[5px] uppercase mb-4">{product.category}</p>
                <h3 className="font-serif text-3xl md:text-4xl text-cream mb-5">{product.name}</h3>
                <p className="text-light-gray text-sm font-light leading-relaxed mb-8 flex-grow">{product.description}</p>
                
                {showQuantitySelector ? (
                    <div className="pt-8 border-t-2 border-cream/15">
                        <div className="flex justify-between items-center gap-4">
                            <div className="flex items-center gap-4">
                                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-8 h-8 border border-cream/30 text-cream">-</button>
                                <span className="text-lg font-bold w-8 text-center">{quantity}</span>
                                <button onClick={() => setQuantity(q => q + 1)} className="w-8 h-8 border border-cream/30 text-cream">+</button>
                            </div>
                            <button onClick={handleAddToCartClick} className="bg-cream text-black py-3 px-6 font-bold text-xs uppercase tracking-[3px]">Conferma</button>
                        </div>
                         <button onClick={() => setShowQuantitySelector(false)} className="text-xs text-cream/50 hover:text-cream w-full text-center mt-4">Annulla</button>
                    </div>
                ) : (
                    <div className="flex justify-between items-center pt-8 border-t-2 border-cream/15">
                        <p className="font-serif text-3xl md:text-4xl text-cream tracking-tight" style={{textShadow: '0 0 10px var(--gold-shine)'}}>€{product.price.toLocaleString()}</p>
                        <button onClick={() => setShowQuantitySelector(true)} className="bg-transparent text-cream py-3 px-6 md:py-4 md:px-8 border-2 border-cream font-bold text-xs uppercase tracking-[4px] relative overflow-hidden transition-all duration-500 ease-in-out hover:text-black z-0 group/btn">
                            <span className="absolute inset-0 bg-cream transform -translate-x-full transition-transform duration-500 ease-in-out group-hover/btn:translate-x-0 z-[-1]"></span>
                            <span className="relative z-10">AGGIUNGI</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};


interface ProductSectionProps {
    products: Product[];
    onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductSection: React.FC<ProductSectionProps> = ({ products, onAddToCart }) => {
    return (
        <section id="prodotti" className="py-24 md:py-32 px-4 md:px-8 lg:px-16 bg-black">
             <div className="text-center mb-20 md:mb-24">
                <p className="text-sm tracking-[8px] uppercase text-light-gray mb-8">LA SELEZIONE PRESTIGE</p>
                <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light uppercase text-cream tracking-tight relative inline-block">
                    I Nostri Capolavori
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-24 h-0.5 bg-cream"></span>
                </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 max-w-7xl mx-auto">
                {products.map(p => <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />)}
            </div>
        </section>
    );
};
