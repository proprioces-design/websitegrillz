import React, { useState, useRef, useEffect } from 'react';
import { CloseIcon, SendIcon } from './Icons';
import { Spinner } from './Spinner';
import { chatWithGemini } from '../services/geminiService';
import { ChatMessage, DisplayMessage } from '../types';

interface ChatWidgetProps {
    showNotification: (message: string, type: 'success' | 'error' | 'info') => void;
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({ showNotification }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [history, setHistory] = useState<ChatMessage[]>([]);
    const [displayMessages, setDisplayMessages] = useState<DisplayMessage[]>([
        { sender: 'bot', text: "Ciao! Sono l'assistente virtuale di ICEGRILLZ. Come posso aiutarti oggi?" }
    ]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [displayMessages]);

    const handleSend = async () => {
        if (input.trim() === '') return;

        const userMessageText = input;
        const userDisplayMessage: DisplayMessage = { sender: 'user', text: userMessageText };
        const loadingMessage: DisplayMessage = { sender: 'bot', text: '', isLoading: true };
        
        setDisplayMessages(prev => [...prev, userDisplayMessage, loadingMessage]);
        setInput('');

        try {
            const botResponse = await chatWithGemini(history, userMessageText);
            
            setHistory(prev => [
                ...prev, 
                { role: 'user', parts: [{ text: userMessageText }] },
                { role: 'model', parts: [{ text: botResponse }] }
            ]);

            const newBotMessage: DisplayMessage = { sender: 'bot', text: botResponse };
            setDisplayMessages(prev => [...prev.slice(0, -1), newBotMessage]);

        } catch (error) {
            console.error("Chat API error:", error);
            const errorMessage: DisplayMessage = { sender: 'bot', text: 'Spiacente, ho riscontrato un problema di connessione. Riprova più tardi.' };
            setDisplayMessages(prev => [...prev.slice(0, -1), errorMessage]);
            showNotification("Errore dell'assistente AI", 'error');
        }
    };

    return (
        <div className="fixed bottom-8 right-8 z-[1000]">
            {/* FIX: Replaced invalid inline style with TailwindCSS responsive classes */}
            <div className={`fixed bottom-[100px] right-5 w-[calc(100vw-40px)] sm:bottom-28 sm:right-8 sm:w-full sm:max-w-[380px] h-[550px] bg-dark-gray border-2 border-cream/20 rounded-2xl flex-col shadow-2xl shadow-black/70 overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'flex opacity-100 translate-y-0' : 'hidden opacity-0 translate-y-10'}`}
            >
                <div className="p-5 bg-gradient-to-r from-cream/10 to-cream/5 border-b border-cream/20 flex justify-between items-center flex-shrink-0">
                    <h3 className="text-base font-semibold tracking-[3px] text-cream">ASSISTENTE AI</h3>
                    <button onClick={() => setIsOpen(false)} className="text-cream opacity-70 hover:opacity-100 hover:rotate-90 transition-transform">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </div>
                <div className="flex-1 p-5 overflow-y-auto flex flex-col gap-4">
                    {displayMessages.map((msg, index) => (
                        <div key={index} className={`py-3 px-4 rounded-2xl max-w-[85%] text-sm leading-relaxed transition-all duration-300 ${msg.sender === 'bot' ? 'bg-cream/10 self-start border border-cream/20' : 'bg-cream text-black self-end'}`}>
                           {msg.isLoading ? <Spinner size="w-5 h-5" /> : msg.text}
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>
                <div className="p-4 border-t border-cream/20 flex gap-3 flex-shrink-0">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Scrivi un messaggio..."
                        className="flex-1 py-3 px-4 bg-cream/5 border border-cream/20 rounded-full text-cream text-sm focus:outline-none focus:ring-2 focus:ring-cream/50"
                    />
                    <button onClick={handleSend} className="w-11 h-11 rounded-full bg-cream text-black flex items-center justify-center hover:scale-110 hover:shadow-lg hover:shadow-cream/30 transition-all flex-shrink-0">
                        <SendIcon />
                    </button>
                </div>
            </div>

            <button onClick={() => setIsOpen(!isOpen)} 
                className="w-16 h-16 rounded-full bg-gradient-to-br from-cream to-white text-black flex items-center justify-center shadow-lg shadow-cream/40 transition-transform duration-300 animate-[pulse_3s_ease-in-out_infinite] hover:animate-none hover:scale-110"
                aria-label="Toggle chat"
            >
                 <i className="fas fa-comments text-2xl"></i>
            </button>
        </div>
    );
};