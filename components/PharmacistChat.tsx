
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';

const PharmacistChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMessage,
        config: {
          systemInstruction: `Você é um farmacêutico atencioso da Farma Ultra Popular. 
          Sua missão é tirar dúvidas sobre medicamentos, dosagens e saúde de forma clara e profissional. 
          Sempre avise que para casos graves o cliente deve procurar um médico. 
          Seja empático e fale em português do Brasil. 
          Mantenha as respostas curtas e amigáveis para leitura no celular.`
        }
      });

      const modelResponse = response.text || "Desculpe, tive um problema ao processar sua dúvida. Pode repetir?";
      setMessages(prev => [...prev, { role: 'model', text: modelResponse }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Erro na conexão. Verifique sua internet." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="fixed bottom-24 right-4 z-[60] bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-4 py-3 rounded-full flex items-center gap-2 shadow-2xl font-bold text-sm active:scale-95 transition-transform"
        >
          <span className="material-icons-round text-lg">forum</span>
          Falar com Farmacêutico
        </button>
      )}

      {/* Chat Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center px-4 pb-20 pointer-events-none">
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-sm pointer-events-auto" 
            onClick={() => setIsOpen(false)} 
          />
          <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl shadow-2xl flex flex-col h-[60vh] pointer-events-auto animate-in slide-in-from-bottom-10 duration-300">
            {/* Header */}
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-primary rounded-t-3xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                  <span className="material-icons-round text-primary">support_agent</span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">Apoio Farmacêutico</h3>
                  <p className="text-red-100 text-[10px] leading-none">Online agora</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/60 hover:text-white"
              >
                <span className="material-icons-round">close</span>
              </button>
            </div>

            {/* Body */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 hide-scrollbar"
            >
              {messages.length === 0 && (
                <div className="text-center py-10 px-4">
                  <p className="text-xs text-slate-400">Olá! Eu sou o assistente virtual da Ultra Popular. Como posso ajudar com sua saúde hoje?</p>
                </div>
              )}
              {messages.map((m, i) => (
                <div 
                  key={i} 
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] p-3 rounded-2xl text-xs font-medium leading-relaxed ${
                    m.role === 'user' 
                      ? 'bg-primary text-white rounded-br-none' 
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-none'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-2xl rounded-bl-none">
                    <div className="flex gap-1">
                      <div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" />
                      <div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form 
              onSubmit={handleSendMessage}
              className="p-4 border-t border-slate-100 dark:border-slate-800 flex gap-2"
            >
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Tire sua dúvida aqui..."
                className="flex-1 bg-slate-100 dark:bg-slate-800 border-none rounded-full px-4 py-2 text-xs focus:ring-1 focus:ring-primary/40 outline-none"
              />
              <button 
                type="submit"
                disabled={!input.trim() || isTyping}
                className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center disabled:opacity-50 active:scale-90 transition-transform"
              >
                <span className="material-icons-round text-sm">send</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default PharmacistChat;
