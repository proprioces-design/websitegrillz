import React from 'react';
import { CartItem } from '../types';
import { CloseIcon, TrashIcon } from './Icons';

interface CartSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    cartItems: CartItem[];
    total: number;
    onUpdateQuantity: (productId: number, newQuantity: number) => void;
    onRemoveItem: (productId: number) => void;
    onCheckout: () => void;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, cartItems, total, onUpdateQuantity, onRemoveItem, onCheckout }) => {
    return (
        <>
            <div 
                onClick={onClose} 
                className={`fixed inset-0 bg-black/70 z-[998] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            ></div>
            <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-dark-gray/90 backdrop-blur-xl border-l-2 border-cream/20 shadow-2xl shadow-black/60 z-[999] transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
                <div className="flex justify-between items-center p-6 md:p-8 border-b-2 border-cream/10 flex-shrink-0">
                    <h2 className="font-serif text-2xl md:text-3xl tracking-wider">CARRELLO</h2>
                    <button onClick={onClose}><CloseIcon className="w-7 h-7 text-cream/70 hover:text-cream hover:rotate-90 transition-transform"/></button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-6 md:p-8">
                    {cartItems.length > 0 ? cartItems.map(item => (
                        <div key={item.id} className="flex gap-4 md:gap-6 py-6 border-b border-cream/10">
                            <div className="w-24 h-24 bg-medium-gray flex items-center justify-center text-4xl border border-cream/10 flex-shrink-0">{item.images[0]}</div>
                            <div className="flex-1 flex flex-col justify-between">
                                <div>
                                    <h3 className="text-base md:text-lg font-medium text-cream">{item.name}</h3>
                                    <p className="font-serif text-lg md:text-xl text-cream/80">€{item.price.toLocaleString()}</p>
                                </div>
                                <div className="flex items-center justify-between mt-2">
                                    <div className="flex items-center gap-3">
                                        <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 border border-cream/30 text-cream">-</button>
                                        <span className="w-6 text-center">{item.quantity}</span>
                                        <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 border border-cream/30 text-cream">+</button>
                                    </div>
                                    <button onClick={() => onRemoveItem(item.id)} className="text-cream/50 hover:text-error transition-colors"><TrashIcon /></button>
                                </div>
                            </div>
                        </div>
                    )) : (
                        <div className="text-center text-light-gray mt-20 flex flex-col items-center">
                            <i className="fas fa-shopping-bag text-6xl opacity-30 mb-6"></i>
                            <p>Il tuo carrello è vuoto</p>
                        </div>
                    )}
                </div>
                 
                 {cartItems.length > 0 && (
                    <div className="p-6 md:p-8 border-t-2 border-cream/20 bg-dark-gray/80 flex-shrink-0">
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-xl md:text-2xl font-semibold">TOTALE</span>
                            <span className="font-serif text-3xl md:text-4xl text-cream" style={{textShadow: '0 0 10px var(--gold-shine)'}}>€{total.toLocaleString()}</span>
                        </div>
                        <button 
                            onClick={onCheckout}
                            className="w-full bg-cream text-black py-4 text-sm font-bold uppercase tracking-[4px] hover:bg-white hover:shadow-lg hover:shadow-cream/30 transition-all"
                        >
                            Procedi al Checkout
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};
