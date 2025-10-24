import React, { useState } from 'react';
import { CloseIcon, CheckIcon } from './Icons';
import { CartItem } from '../types';

interface CheckoutModalProps {
    isOpen: boolean;
    onClose: () => void;
    cartItems: CartItem[];
    total: number;
    onPurchase: () => void;
}

type CheckoutStep = 'shipping' | 'payment' | 'review' | 'success';

const FormInput: React.FC<{label: string, id: string, type?: string, placeholder?: string}> = ({label, id, type="text", placeholder}) => (
     <div className="mb-4">
        <label htmlFor={id} className="block text-xs uppercase tracking-[3px] mb-2 text-light-gray">{label}</label>
        <input type={type} id={id} placeholder={placeholder} required className="w-full p-3 bg-cream/5 border border-cream/20 rounded-md text-cream focus:outline-none focus:ring-2 focus:ring-cream/50" />
    </div>
)

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, cartItems, total, onPurchase }) => {
    const [step, setStep] = useState<CheckoutStep>('shipping');

    const handleNext = (e: React.FormEvent) => {
        e.preventDefault();
        if (step === 'shipping') setStep('payment');
        else if (step === 'payment') setStep('review');
    };

    const handlePurchase = () => {
        setStep('success');
        setTimeout(() => {
            onPurchase();
            setStep('shipping'); // Reset for next time
        }, 2000);
    };
    
    if (!isOpen) return null;

    return (
        <>
            <div className={`modal-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}></div>
            <div className={`modal-container ${isOpen ? 'active' : ''} w-full max-w-2xl`}>
                <button onClick={onClose} className="modal-close-btn"><CloseIcon /></button>

                {step === 'success' ? (
                    <div className="p-12 text-center">
                        <div className="w-24 h-24 rounded-full bg-success/20 border-2 border-success flex items-center justify-center mx-auto mb-6">
                            <CheckIcon className="w-12 h-12 text-success" />
                        </div>
                        <h2 className="font-serif text-3xl text-cream mb-2">Grazie!</h2>
                        <p className="text-light-gray">Il tuo ordine è stato completato con successo.</p>
                    </div>
                ) : (
                    <>
                        <div className="p-8 md:p-10 border-b border-cream/10">
                             <h2 className="font-serif text-3xl text-center text-cream tracking-wider">Checkout</h2>
                             <div className="flex justify-center items-center gap-4 mt-4">
                                 <span className={step === 'shipping' ? 'text-cream' : 'text-cream/50'}>Spedizione</span>
                                 <span className="text-cream/50">&rarr;</span>
                                 <span className={step === 'payment' ? 'text-cream' : 'text-cream/50'}>Pagamento</span>
                                  <span className="text-cream/50">&rarr;</span>
                                 <span className={step === 'review' ? 'text-cream' : 'text-cream/50'}>Riepilogo</span>
                             </div>
                        </div>

                        <div className="p-8 md:p-10">
                            {step === 'shipping' && (
                                <form onSubmit={handleNext}>
                                    <FormInput label="Nome Completo" id="fullName" placeholder="Mario Rossi" />
                                    <FormInput label="Indirizzo" id="address" placeholder="Via Roma, 10" />
                                    <div className="flex gap-4">
                                        <div className="w-2/3"><FormInput label="Città" id="city" placeholder="Milano" /></div>
                                        <div className="w-1/3"><FormInput label="CAP" id="zip" placeholder="20121" /></div>
                                    </div>
                                    <button type="submit" className="w-full mt-4 bg-cream text-black py-3 text-sm font-bold uppercase tracking-[4px] hover:bg-white transition-colors">Vai al Pagamento</button>
                                </form>
                            )}

                            {step === 'payment' && (
                                <form onSubmit={handleNext}>
                                    <FormInput label="Numero Carta" id="cc-number" placeholder="•••• •••• •••• ••••" />
                                     <div className="flex gap-4">
                                        <div className="w-1/2"><FormInput label="Scadenza" id="cc-expiry" placeholder="MM/AA" /></div>
                                        <div className="w-1/2"><FormInput label="CVV" id="cc-cvv" placeholder="•••" /></div>
                                    </div>
                                     <button type="submit" className="w-full mt-4 bg-cream text-black py-3 text-sm font-bold uppercase tracking-[4px] hover:bg-white transition-colors">Vai al Riepilogo</button>
                                </form>
                            )}

                            {step === 'review' && (
                                <div>
                                    <h3 className="text-xl font-semibold mb-4 text-cream">Riepilogo Ordine</h3>
                                    <div className="max-h-40 overflow-y-auto border-y border-cream/10 mb-4">
                                        {cartItems.map(item => (
                                            <div key={item.id} className="flex justify-between items-center py-2">
                                                <span>{item.name} x {item.quantity}</span>
                                                <span>€{(item.price * item.quantity).toLocaleString()}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex justify-between items-center font-bold text-xl mb-6">
                                        <span>Totale</span>
                                        <span className="font-serif text-2xl">€{total.toLocaleString()}</span>
                                    </div>
                                    <button onClick={handlePurchase} className="w-full mt-4 bg-cream text-black py-3 text-sm font-bold uppercase tracking-[4px] hover:bg-white transition-colors">Completa Acquisto</button>
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>
        </>
    );
};
