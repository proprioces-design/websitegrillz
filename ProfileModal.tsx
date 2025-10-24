import React from 'react';
import { CloseIcon } from './Icons';

interface ProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const OrderHistoryItem: React.FC<{orderId: string, date: string, total: string, status: string}> = ({orderId, date, total, status}) => (
    <div className="flex justify-between items-center py-4 border-b border-cream/10">
        <div>
            <p className="font-bold text-cream">Ordine #{orderId}</p>
            <p className="text-sm text-light-gray">{date}</p>
        </div>
        <div className="text-right">
             <p className="font-serif text-lg text-cream">{total}</p>
             <p className="text-xs text-green-400">{status}</p>
        </div>
    </div>
);


export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <>
            <div className={`modal-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}></div>
            <div className={`modal-container ${isOpen ? 'active' : ''} w-full max-w-2xl p-10 md:p-12`}>
                <button onClick={onClose} className="modal-close-btn"><CloseIcon /></button>
                <div className="flex items-center gap-6 mb-10">
                    <div className="w-20 h-20 rounded-full bg-medium-gray flex items-center justify-center text-3xl font-serif border-2 border-cream/20">
                        M
                    </div>
                    <div>
                        <h2 className="font-serif text-3xl md:text-4xl text-cream">Mario Rossi</h2>
                        <p className="text-light-gray">mario.rossi@email.com</p>
                    </div>
                </div>

                <h3 className="text-xl font-semibold tracking-wider uppercase text-cream/80 border-b border-cream/20 pb-2 mb-4">Cronologia Ordini</h3>
                <div className="max-h-60 overflow-y-auto pr-4">
                    <OrderHistoryItem orderId="7C65F" date="15 Luglio 2024" total="€ 9,500" status="Spedito" />
                    <OrderHistoryItem orderId="6B43E" date="02 Maggio 2024" total="€ 1,800" status="Consegnato" />
                    <OrderHistoryItem orderId="5A12D" date="11 Gennaio 2024" total="€ 12,500" status="Consegnato" />
                </div>
                 <button className="w-full mt-8 bg-transparent text-cream py-3 border border-cream/30 text-sm font-bold uppercase tracking-[4px] hover:bg-cream/10 transition-colors">
                    ESCI
                </button>
            </div>
        </>
    );
};
