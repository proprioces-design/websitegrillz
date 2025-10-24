import React, { useState } from 'react';
import { CloseIcon } from './Icons';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    onLoginSuccess: () => void;
}

const AuthForm: React.FC<{isActive: boolean, children: React.ReactNode, onSubmit: (e: React.FormEvent) => void}> = ({isActive, children, onSubmit}) => (
    <form onSubmit={onSubmit} className={`${isActive ? 'block' : 'hidden'} animate-fadeIn`}>
        {children}
         <style>{`
            @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
            .animate-fadeIn { animation: fadeIn 0.5s ease-in-out; }
        `}</style>
    </form>
)

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
    const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
    
    if (!isOpen) return null;

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock successful login
        onLoginSuccess();
    }

    return (
        <>
            <div className={`modal-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}></div>
            <div className={`modal-container ${isOpen ? 'active' : ''} w-full max-w-md p-10 md:p-12`}>
                <button onClick={onClose} className="modal-close-btn"><CloseIcon /></button>
                <h2 className="font-serif text-3xl md:text-4xl text-center mb-8 text-cream tracking-wider">BENVENUTO</h2>
                <div className="flex gap-4 mb-8 border-b border-cream/10">
                    <button 
                        onClick={() => setActiveTab('login')}
                        className={`flex-1 pb-3 text-sm uppercase tracking-[3px] border-b-2 transition-colors ${activeTab === 'login' ? 'border-cream text-cream' : 'border-transparent text-cream/50'}`}
                    >
                        Login
                    </button>
                    <button 
                        onClick={() => setActiveTab('register')}
                        className={`flex-1 pb-3 text-sm uppercase tracking-[3px] border-b-2 transition-colors ${activeTab === 'register' ? 'border-cream text-cream' : 'border-transparent text-cream/50'}`}
                    >
                        Registrati
                    </button>
                </div>
                
                <AuthForm isActive={activeTab === 'login'} onSubmit={handleLogin}>
                    <div className="mb-6">
                        <label className="block text-xs uppercase tracking-[3px] mb-2 text-light-gray">Email</label>
                        <input type="email" required className="w-full p-3 bg-cream/5 border border-cream/20 rounded-md text-cream focus:outline-none focus:ring-2 focus:ring-cream/50" />
                    </div>
                    <div className="mb-6">
                        <label className="block text-xs uppercase tracking-[3px] mb-2 text-light-gray">Password</label>
                        <input type="password" required className="w-full p-3 bg-cream/5 border border-cream/20 rounded-md text-cream focus:outline-none focus:ring-2 focus:ring-cream/50" />
                    </div>
                    <button type="submit" className="w-full mt-4 bg-cream text-black py-4 text-sm font-bold uppercase tracking-[4px] hover:bg-white transition-colors">Accedi</button>
                </AuthForm>

                 <AuthForm isActive={activeTab === 'register'} onSubmit={(e) => e.preventDefault()}>
                    <div className="mb-6">
                        <label className="block text-xs uppercase tracking-[3px] mb-2 text-light-gray">Nome Completo</label>
                        <input type="text" required className="w-full p-3 bg-cream/5 border border-cream/20 rounded-md text-cream focus:outline-none focus:ring-2 focus:ring-cream/50" />
                    </div>
                    <div className="mb-6">
                        <label className="block text-xs uppercase tracking-[3px] mb-2 text-light-gray">Email</label>
                        <input type="email" required className="w-full p-3 bg-cream/5 border border-cream/20 rounded-md text-cream focus:outline-none focus:ring-2 focus:ring-cream/50" />
                    </div>
                    <div className="mb-6">
                        <label className="block text-xs uppercase tracking-[3px] mb-2 text-light-gray">Password</label>
                        <input type="password" required className="w-full p-3 bg-cream/5 border border-cream/20 rounded-md text-cream focus:outline-none focus:ring-2 focus:ring-cream/50" />
                    </div>
                    <button type="submit" className="w-full mt-4 bg-cream text-black py-4 text-sm font-bold uppercase tracking-[4px] hover:bg-white transition-colors">Registrati</button>
                </AuthForm>
            </div>
        </>
    );
};
