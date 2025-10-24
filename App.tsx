import React, { useState, useEffect, useCallback } from 'react';
import { products as initialProducts } from './constants';
import { Product, CartItem, NotificationMessage } from './types';

import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductSection } from './components/ProductSection';
import { Features } from './components/Features';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { CartSidebar } from './components/CartSidebar';
import { AuthModal } from './components/AuthModal';
import { ProfileModal } from './components/ProfileModal';
import { CheckoutModal } from './components/CheckoutModal';
import { AiStudioModal } from './components/AiStudioModal';
import { ChatWidget } from './components/ChatWidget';
import { Notification } from './components/Notification';


// Mock window.aistudio for Veo API key selection if not present
if (typeof window !== 'undefined' && !(window as any).aistudio) {
    (window as any).aistudio = {
        hasSelectedApiKey: async () => {
             return !!process.env.API_KEY;
        },
        openSelectKey: async () => {
            alert("Per questa funzionalità è richiesta una chiave API. Consulta ai.google.dev/gemini-api/docs/billing per informazioni sulla fatturazione.");
            // In a real scenario, this would trigger a native key selection dialog.
            // We are mocking a successful selection for development purposes.
            return true;
        }
    };
}


export default function App() {
    const [products] = useState<Product[]>(initialProducts);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
    const [isAiModalOpen, setIsAiModalOpen] = useState(false);
    const [notification, setNotification] = useState<NotificationMessage | null>(null);

    const showNotification = useCallback((message: string, type: 'success' | 'error' | 'info' = 'info') => {
        setNotification({ id: Date.now(), message, type });
    }, []);

    const addToCart = (product: Product, quantity: number) => {
        if (quantity <= 0) return;
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
                );
            }
            return [...prevCart, { ...product, quantity }];
        });
        showNotification(`${quantity} x ${product.name} aggiunto al carrello!`, 'success');
        setTimeout(() => setIsCartOpen(true), 300);
    };

    const updateQuantity = (productId: number, newQuantity: number) => {
        setCart(cart =>
            cart
                .map(item => (item.id === productId ? { ...item, quantity: newQuantity } : item))
                .filter(item => item.quantity > 0)
        );
    };
    
    const removeFromCart = (productId: number) => {
        setCart(cart => cart.filter(item => item.id !== productId));
        showNotification('Prodotto rimosso dal carrello.', 'info');
    };

    const clearCart = () => {
        setCart([]);
    };
    
    const handleCheckout = () => {
        setIsCartOpen(false);
        setIsCheckoutModalOpen(true);
    };
    
    const handlePurchaseComplete = () => {
        clearCart();
        setIsCheckoutModalOpen(false);
        showNotification('Grazie per il tuo acquisto!', 'success');
    }

    const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    const openProfile = () => {
      setIsAuthModalOpen(false);
      setIsProfileModalOpen(true);
    }

    return (
        <div className="bg-black text-cream font-sans min-h-screen">
            
            <Header 
                cartCount={cartCount}
                onCartClick={() => setIsCartOpen(true)}
                onAuthClick={() => setIsAuthModalOpen(true)}
                onProfileClick={() => setIsProfileModalOpen(true)}
                onAiStudioClick={() => setIsAiModalOpen(true)}
            />
            
            <main>
                <Hero />
                <ProductSection products={products} onAddToCart={addToCart} />
                <Features />
                <Testimonials />
            </main>

            <Footer />
            
            <CartSidebar 
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cartItems={cart}
                total={cartTotal}
                onUpdateQuantity={updateQuantity}
                onRemoveItem={removeFromCart}
                onCheckout={handleCheckout}
            />

            <AuthModal 
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
                onLoginSuccess={openProfile}
            />

            <ProfileModal
                isOpen={isProfileModalOpen}
                onClose={() => setIsProfileModalOpen(false)}
            />

            <CheckoutModal
                isOpen={isCheckoutModalOpen}
                onClose={() => setIsCheckoutModalOpen(false)}
                cartItems={cart}
                total={cartTotal}
                onPurchase={handlePurchaseComplete}
            />
            
            <AiStudioModal 
                isOpen={isAiModalOpen}
                onClose={() => setIsAiModalOpen(false)}
                showNotification={showNotification}
            />

            <ChatWidget showNotification={showNotification}/>

            <Notification notification={notification} onClear={() => setNotification(null)} />
        </div>
    );
}
