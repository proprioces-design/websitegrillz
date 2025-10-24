import React, { useState, useCallback, useRef } from 'react';
import { CloseIcon, Icon } from './Icons';
import { Spinner } from './Spinner';
import {
    generateImage,
    generateVideo,
    checkVideoOperation,
    analyzeWithGemini
} from '../services/geminiService';
import { VEO_LOADING_MESSAGES } from '../constants';

interface AiStudioModalProps {
    isOpen: boolean;
    onClose: () => void;
    showNotification: (message: string, type: 'success' | 'error' | 'info') => void;
}

type AiTab = 'image-gen' | 'video-gen' | 'image-analyse' | 'video-analyse';

const AiTabButton: React.FC<{ tabId: AiTab; activeTab: AiTab; onClick: (tab: AiTab) => void; icon: string; label: string }> = ({ tabId, activeTab, onClick, icon, label }) => (
    <button
        onClick={() => onClick(tabId)}
        className={`flex flex-col md:flex-row items-center gap-2 md:gap-4 p-3 md:p-4 w-full text-left rounded-md transition-colors text-sm ${activeTab === tabId ? 'bg-cream/10 text-cream' : 'text-cream/70 hover:bg-cream/5'}`}
    >
        <Icon name={icon} className="text-xl w-6" />
        <span className="hidden md:inline">{label}</span>
    </button>
);

const FileDropArea: React.FC<{onFileSelect: (file: File | null) => void, accept: string, icon: string, text: string}> = ({onFileSelect, accept, icon, text}) => {
    const [preview, setPreview] = useState<string | null>(null);
    const [fileName, setFileName] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFile = (file: File | null) => {
        if(fileInputRef.current) fileInputRef.current.value = "";

        if (!file) {
            onFileSelect(null);
            setPreview(null);
            setFileName(null);
            return;
        }

        if (!file.type.match(accept.replace(/,/g, '|').replace(/\/\*/g, '/.*'))) {
            // This could be enhanced with a notification from the parent.
            return;
        }

        onFileSelect(file);
        setFileName(file.name);

        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onloadend = () => setPreview(reader.result as string);
            reader.readAsDataURL(file);
        } else {
            setPreview(null);
        }
    };
    
    const onDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
    };
    
    const onDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        handleFile(e.dataTransfer.files[0]);
    };
    
    const handleClear = (e: React.MouseEvent) => {
        e.stopPropagation();
        handleFile(null);
    };

    return (
        <div 
            className="relative border-2 border-dashed border-cream/30 rounded-lg p-6 text-center cursor-pointer transition-colors hover:bg-cream/5 hover:border-cream/50 min-h-[120px] flex flex-col justify-center items-center"
            onClick={() => fileInputRef.current?.click()}
            onDragOver={onDragOver}
            onDrop={onDrop}
        >
            <input type="file" accept={accept} ref={fileInputRef} onChange={e => handleFile(e.target.files?.[0] || null)} className="hidden" />
            
            {fileName && (
                <button
                    onClick={handleClear}
                    className="absolute top-2 right-2 z-10 p-1 text-cream/50 hover:text-cream transition-colors"
                    aria-label="Rimuovi file"
                >
                    <CloseIcon className="w-4 h-4" />
                </button>
            )}
            
            {preview ? (
                <img src={preview} alt="Anteprima" className="max-h-24 rounded-md object-contain" />
            ) : fileName ? (
                 <div className="flex flex-col items-center text-cream">
                    <Icon name={accept.includes('video') ? 'file-video' : 'file'} className="text-3xl text-cream/50 mb-2" />
                    <p className="text-xs text-light-gray break-all max-w-full px-2">{fileName}</p>
                </div>
            ) : (
                <div className="flex flex-col items-center">
                    <Icon name={icon} className="text-3xl text-cream/50 mb-3" />
                    <p className="text-sm text-light-gray">{text}</p>
                </div>
            )}
        </div>
    );
};


export const AiStudioModal: React.FC<AiStudioModalProps> = ({ isOpen, onClose, showNotification }) => {
    const [activeTab, setActiveTab] = useState<AiTab>('image-gen');
    const [loading, setLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('');
    
    const [imageGenResult, setImageGenResult] = useState<string | null>(null);
    const [videoGenResult, setVideoGenResult] = useState<string | null>(null);
    const [analysisResult, setAnalysisResult] = useState<string | null>(null);

    const [imageGenPrompt, setImageGenPrompt] = useState('Un singolo dente canino in oro bianco 18k, completamente ricoperto di diamanti VVS');
    const [imageGenAspectRatio, setImageGenAspectRatio] = useState('1:1');
    
    const [videoGenPrompt, setVideoGenPrompt] = useState('Un primo piano di un grillz in platino che brilla lentamente');
    const [videoGenImage, setVideoGenImage] = useState<File | null>(null);
    const [videoGenAspectRatio, setVideoGenAspectRatio] = useState<'16:9' | '9:16'>('16:9');

    const [analyseFile, setAnalyseFile] = useState<File | null>(null);
    const [analysePrompt, setAnalysePrompt] = useState('Che tipo di pietre sono? Quanto costerebbe un design simile?');

    const handleGenerateImage = async () => {
        if (!imageGenPrompt) return showNotification('Per favore, inserisci una descrizione.', 'info');
        setLoading(true);
        setLoadingMessage('Generando immagine...');
        setImageGenResult(null);
        try {
            const base64Image = await generateImage(imageGenPrompt, imageGenAspectRatio);
            setImageGenResult(`data:image/jpeg;base64,${base64Image}`);
        } catch (e) {
            console.error(e);
            showNotification('Errore durante la generazione dell\'immagine.', 'error');
        } finally {
            setLoading(false);
        }
    };
    
    const handleGenerateVideo = async () => {
        if (!videoGenPrompt && !videoGenImage) return showNotification('Inserisci una descrizione o carica un\'immagine.', 'info');
        setLoading(true);
        setVideoGenResult(null);
        let loadingInterval: any;

        try {
             let messageIndex = 0;
             setLoadingMessage(VEO_LOADING_MESSAGES[messageIndex]);
             loadingInterval = setInterval(() => {
                 messageIndex = (messageIndex + 1) % VEO_LOADING_MESSAGES.length;
                 setLoadingMessage(VEO_LOADING_MESSAGES[messageIndex]);
             }, 4000);
             
             let operation = await generateVideo(videoGenPrompt, videoGenImage, videoGenAspectRatio);

             while (!operation.done) {
                await new Promise(resolve => setTimeout(resolve, 5000));
                operation = await checkVideoOperation(operation);
             }

             clearInterval(loadingInterval);
             const videoData = operation.response?.generatedVideos?.[0]?.video?.uri;
             if(videoData) {
                 const response = await fetch(`${videoData}&key=${process.env.API_KEY}`);
                 const blob = await response.blob();
                 const videoUrl = URL.createObjectURL(blob);
                 setVideoGenResult(videoUrl);
             } else {
                throw new Error("Generazione video non riuscita.");
             }

        } catch (e: any) {
            clearInterval(loadingInterval);
            console.error(e);
            let msg = 'Errore durante la generazione del video.';
            if (e.message && e.message.includes('not found')) msg = 'API Key non valida.';
            showNotification(msg, 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleAnalyse = async () => {
        const isVideo = activeTab === 'video-analyse';
        if (!analysePrompt || !analyseFile) return showNotification('Carica un file e inserisci una domanda.', 'info');
        if (isVideo && analyseFile.size > 20 * 1024 * 1024) return showNotification('Il file video è troppo grande (max 20MB).', 'info');

        setLoading(true);
        setLoadingMessage(`Analizzando ${isVideo ? 'video' : 'immagine'}...`);
        setAnalysisResult(null);
        
        try {
            const result = await analyzeWithGemini(analysePrompt, analyseFile);
            setAnalysisResult(result);
        } catch (e) {
            console.error(e);
            showNotification('Errore durante l\'analisi.', 'error');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    const renderContent = () => {
        const resultContainer = (children: React.ReactNode) => (
             <div className="mt-6 min-h-[300px] bg-black/30 border-2 border-dashed border-cream/20 rounded-lg flex items-center justify-center p-4 relative">
                {loading && (
                    <div className="absolute inset-0 bg-dark-gray/80 backdrop-blur-sm flex flex-col items-center justify-center z-10">
                        <Spinner />
                        <p className="mt-4 text-sm text-cream tracking-wider">{loadingMessage}</p>
                    </div>
                )}
                {children}
            </div>
        );

        switch(activeTab) {
            case 'image-gen': return (
                <div>
                    <h3 className="font-serif text-2xl mb-2">Genera il Tuo Grillz Unico</h3>
                    <p className="text-sm text-light-gray mb-6">Descrivi il design dei tuoi sogni e lascia che la nostra AI lo trasformi in un'immagine.</p>
                    <textarea value={imageGenPrompt} onChange={e => setImageGenPrompt(e.target.value)} className="w-full p-3 bg-cream/5 border border-cream/20 rounded-md text-cream h-24 mb-4" />
                    <select value={imageGenAspectRatio} onChange={e => setImageGenAspectRatio(e.target.value)} className="w-full p-3 bg-cream/5 border border-cream/20 rounded-md text-cream mb-4">
                        <option value="1:1">Quadrato (1:1)</option>
                        <option value="16:9">Orizzontale (16:9)</option>
                        <option value="9:16">Verticale (9:16)</option>
                    </select>
                    <button onClick={handleGenerateImage} disabled={loading} className="w-full bg-cream text-black py-3 font-bold uppercase tracking-widest disabled:bg-medium-gray">Genera</button>
                    {resultContainer(imageGenResult ? <img src={imageGenResult} alt="Generated" className="max-h-[400px] object-contain"/> : <p>Il risultato apparirà qui</p>)}
                </div>
            )
            case 'video-gen': return (
                 <div>
                    <h3 className="font-serif text-2xl mb-2">Anima il Tuo Design</h3>
                    <p className="text-sm text-light-gray mb-6">Crea un video dinamico del tuo grillz partendo da un'idea o un'immagine.</p>
                    <textarea value={videoGenPrompt} onChange={e => setVideoGenPrompt(e.target.value)} className="w-full p-3 bg-cream/5 border border-cream/20 rounded-md text-cream h-24 mb-4" />
                    <FileDropArea onFileSelect={setVideoGenImage} accept="image/*" icon="upload" text="Immagine di partenza (Opzionale)" />
                    <select value={videoGenAspectRatio} onChange={e => setVideoGenAspectRatio(e.target.value as any)} className="w-full p-3 bg-cream/5 border border-cream/20 rounded-md text-cream my-4">
                        <option value="16:9">Orizzontale (16:9)</option>
                        <option value="9:16">Verticale (9:16)</option>
                    </select>
                    <button onClick={handleGenerateVideo} disabled={loading} className="w-full bg-cream text-black py-3 font-bold uppercase tracking-widest disabled:bg-medium-gray">Genera Video</button>
                    {resultContainer(videoGenResult ? <video src={videoGenResult} controls autoPlay loop className="max-h-[400px] object-contain"/> : <p>Il video generato apparirà qui</p>)}
                </div>
            )
            case 'image-analyse':
            case 'video-analyse':
                return (
                 <div>
                    <h3 className="font-serif text-2xl mb-2">Analizza un {activeTab === 'image-analyse' ? 'Immagine' : 'Video'}</h3>
                    <p className="text-sm text-light-gray mb-6">Carica un file per ottenere un'analisi dettagliata, suggerimenti o idee.</p>
                    <FileDropArea onFileSelect={setAnalyseFile} accept={activeTab === 'image-analyse' ? "image/*" : "video/*"} icon="camera" text={`Trascina un ${activeTab === 'image-analyse' ? 'immagine' : 'video'} qui`} />
                    <textarea value={analysePrompt} onChange={e => setAnalysePrompt(e.target.value)} placeholder="Cosa vuoi sapere?" className="w-full p-3 bg-cream/5 border border-cream/20 rounded-md text-cream h-24 my-4" />
                    <button onClick={handleAnalyse} disabled={loading} className="w-full bg-cream text-black py-3 font-bold uppercase tracking-widest disabled:bg-medium-gray">Analizza</button>
                    {resultContainer(analysisResult ? <p className="text-sm text-left whitespace-pre-wrap">{analysisResult}</p> : <p>L'analisi apparirà qui</p>)}
                </div>
            )
        }
    }

    return (
        <>
            <div className={`modal-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}></div>
            <div className={`modal-container ${isOpen ? 'active' : ''} w-[95%] max-w-5xl h-[90vh] flex flex-col`}>
                <div className="p-6 md:p-8 border-b border-cream/10 flex justify-between items-center">
                    <h2 className="font-serif text-2xl md:text-3xl text-cream tracking-wider">Studio Creativo</h2>
                    <button onClick={onClose} className="modal-close-btn top-6 right-6 md:top-8 md:right-8"><CloseIcon /></button>
                </div>
                <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
                    <div className="w-full md:w-56 p-4 border-b md:border-b-0 md:border-r border-cream/10 flex flex-row md:flex-col gap-2 overflow-x-auto">
                        <AiTabButton tabId="image-gen" activeTab={activeTab} onClick={setActiveTab} icon="image" label="Genera Immagine" />
                        <AiTabButton tabId="video-gen" activeTab={activeTab} onClick={setActiveTab} icon="video" label="Genera Video" />
                        <AiTabButton tabId="image-analyse" activeTab={activeTab} onClick={setActiveTab} icon="camera-retro" label="Analizza Immagine" />
                        <AiTabButton tabId="video-analyse" activeTab={activeTab} onClick={setActiveTab} icon="film" label="Analizza Video" />
                    </div>
                    <div className="flex-1 p-6 md:p-8 overflow-y-auto">
                        {renderContent()}
                    </div>
                </div>
            </div>
        </>
    );
};