
import React, { useState, useEffect, useRef } from 'react';
import { getReceptionistResponse } from '../services/geminiService';
import { ChatMessage, User, Conversation } from '../types';
import { db } from '../db';

interface AIChatProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  user: User;
  onBookingIntent: (serviceName: string) => void;
  inline?: boolean;
}

const AIChat: React.FC<AIChatProps> = ({ isOpen, setIsOpen, user, onBookingIntent, inline = false }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const chats = db.getChats();
    const myChat = chats.find(c => c.clientId === user.id);
    if (myChat) {
      setMessages(myChat.messages);
    } else {
      const initial: ChatMessage = {
        id: '1',
        senderId: 'ai',
        senderName: 'Merlin AI',
        senderType: 'ai',
        text: `Welcome ${user.name.split(' ')[0]}! ✨ I'm your Merlin Receptionist. I can help with prices, services, and booking. What can I do for you?`,
        timestamp: new Date().toISOString()
      };
      setMessages([initial]);
      db.saveChat({ clientId: user.id, clientName: user.name, messages: [initial], lastUpdated: new Date().toISOString() });
    }
  }, [user]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      senderId: user.id,
      senderName: user.name,
      senderType: 'user',
      text: inputValue,
      timestamp: new Date().toISOString()
    };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputValue('');
    setIsLoading(true);

    try {
      const history = newMessages.map(m => ({
        role: m.senderType === 'user' ? 'user' as const : 'model' as const,
        parts: [{ text: m.text }]
      }));
      const aiResponseText = await getReceptionistResponse(history, inputValue);
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        senderId: 'ai',
        senderName: 'Merlin AI',
        senderType: 'ai',
        text: aiResponseText || "I'm at your service!",
        timestamp: new Date().toISOString()
      };
      const finalMessages = [...newMessages, aiMessage];
      setMessages(finalMessages);
      db.saveChat({ clientId: user.id, clientName: user.name, messages: finalMessages, lastUpdated: new Date().toISOString() });
      if (aiResponseText?.toLowerCase().includes("notifying")) {
         const serviceNames = ['manicure', 'pedicure', 'massage', 'facial', 'spa'];
         const detected = serviceNames.find(s => aiResponseText.toLowerCase().includes(s));
         if (detected) setTimeout(() => onBookingIntent(detected), 1500);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const ChatContent = (
    <div className={`flex flex-col h-full bg-white ${inline ? '' : 'rounded-[2rem] shadow-2xl overflow-hidden border border-plum/10'}`}>
        {!inline && (
            <div className="bg-plum px-6 py-5 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-blush rounded-xl flex items-center justify-center text-plum text-lg font-bold">M</div>
                  <div>
                    <h3 className="font-serif font-bold text-blush text-md leading-none">Concierge</h3>
                    <p className="text-[8px] text-green-400 font-bold uppercase tracking-widest mt-1">Ready to assist</p>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-blush/40 hover:text-blush text-xl">✕</button>
            </div>
        )}

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-5 bg-cream/30 scroll-smooth">
            {messages.map(m => (
            <div key={m.id} className={`flex ${m.senderType === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] px-5 py-3.5 rounded-[1.5rem] text-[14px] font-medium leading-relaxed shadow-sm ${
                m.senderType === 'user' ? 'bg-plum text-blush rounded-tr-none' : 'bg-white text-plum rounded-tl-none border border-plum/10'
                }`}>
                {m.text}
                </div>
            </div>
            ))}
            {isLoading && (
                <div className="flex justify-start">
                    <div className="bg-white px-4 py-3 rounded-2xl border border-plum/10 shadow-sm flex gap-1">
                        <div className="w-1.5 h-1.5 bg-plum rounded-full animate-bounce" />
                        <div className="w-1.5 h-1.5 bg-plum rounded-full animate-bounce delay-75" />
                        <div className="w-1.5 h-1.5 bg-plum rounded-full animate-bounce delay-150" />
                    </div>
                </div>
            )}
        </div>

        <div className={`p-4 bg-white ${inline ? '' : 'border-t border-plum/10'}`}>
            <div className="flex items-center gap-2 bg-cream rounded-xl px-4 py-1 border border-plum/10">
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything..."
                className="flex-1 bg-transparent border-none py-3 text-sm font-semibold focus:ring-0 text-plum placeholder-plum/30"
            />
            <button 
                onClick={handleSend}
                disabled={!inputValue.trim() || isLoading}
                className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${inputValue.trim() ? 'bg-plum text-blush' : 'bg-plum/10 text-plum/20'}`}
            >
                <svg className="w-4 h-4 fill-current rotate-90" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" /></svg>
            </button>
            </div>
        </div>
    </div>
  );

  if (inline) return ChatContent;

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-24 right-4 w-14 h-14 bg-plum text-blush rounded-2xl shadow-2xl flex items-center justify-center text-xl z-50 transform rotate-3 hover:rotate-0 transition-all active:scale-90"
        >
          ✨
        </button>
      )}

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-plum/20 backdrop-blur-sm p-3">
          <div className="w-full max-w-[440px] h-[75vh]">
            {ChatContent}
          </div>
        </div>
      )}
    </>
  );
};

export default AIChat;
