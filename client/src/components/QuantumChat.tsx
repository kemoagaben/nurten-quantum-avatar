import { useState, useRef, useCallback, useEffect } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import QuantumAvatar from './QuantumAvatar';
import { Send, Mic, MicOff, Volume2, VolumeX, Sparkles, X, Minimize2, Maximize2 } from 'lucide-react';
import { nanoid } from 'nanoid';
import { Streamdown } from 'streamdown';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  emotion?: string;
}

// Viseme extraction from text (simplified phoneme mapping)
function extractViseme(text: string, position: number): string {
  const char = text[position]?.toLowerCase() || '';
  
  const visemeMap: Record<string, string> = {
    'a': 'A', 'e': 'E', 'i': 'I', 'o': 'O', 'u': 'U', 'ü': 'U', 'ö': 'O', 'ı': 'I',
    'm': 'M', 'b': 'B', 'p': 'P',
    'f': 'F', 'v': 'V',
    'l': 'L',
    ' ': 'neutral', '.': 'neutral', ',': 'neutral'
  };
  
  return visemeMap[char] || 'neutral';
}

interface QuantumChatProps {
  context?: {
    currentPage?: string;
    viewingProduct?: string;
    viewingCollection?: string;
  };
  onProductRecommendation?: (productSlug: string) => void;
  isFullScreen?: boolean;
  onClose?: () => void;
}

export default function QuantumChat({ 
  context, 
  onProductRecommendation,
  isFullScreen = false,
  onClose
}: QuantumChatProps) {
  const [sessionId] = useState(() => nanoid());
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Merhaba! Ben NURTEN 2026 Kuantum AI Satış Asistanınızım. Size özel mücevher önerileri sunmak ve koleksiyonlarımız hakkında bilgi vermek için buradayım. Nasıl yardımcı olabilirim?',
      timestamp: new Date(),
      emotion: 'happy'
    }
  ]);
  const [input, setInput] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [emotion, setEmotion] = useState('neutral');
  const [currentViseme, setCurrentViseme] = useState('neutral');
  const [isListening, setIsListening] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const visemeIntervalRef = useRef<NodeJS.Timeout | null>(null);
  
  // Speech recognition setup
  const recognitionRef = useRef<any>(null);
  
  useEffect(() => {
    // @ts-ignore - Speech Recognition API types
    const SpeechRecognitionAPI = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (SpeechRecognitionAPI) {
      recognitionRef.current = new SpeechRecognitionAPI();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'tr-TR';
      
      recognitionRef.current.onresult = (event: any) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setInput(transcript);
      };
      
      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
    
    return () => {
      if (visemeIntervalRef.current) {
        clearInterval(visemeIntervalRef.current);
      }
    };
  }, []);
  
  // Animate visemes during speech
  const animateVisemes = useCallback((text: string) => {
    let position = 0;
    const interval = 80; // ~12 visemes per second
    
    if (visemeIntervalRef.current) {
      clearInterval(visemeIntervalRef.current);
    }
    
    visemeIntervalRef.current = setInterval(() => {
      if (position >= text.length) {
        setCurrentViseme('neutral');
        if (visemeIntervalRef.current) {
          clearInterval(visemeIntervalRef.current);
        }
        return;
      }
      
      setCurrentViseme(extractViseme(text, position));
      position++;
    }, interval);
  }, []);
  
  const sendMessage = trpc.chat.send.useMutation({
    onSuccess: (data) => {
      const assistantMessage: Message = {
        id: nanoid(),
        role: 'assistant',
        content: data.message,
        timestamp: new Date(),
        emotion: 'happy'
      };
      setMessages(prev => [...prev, assistantMessage]);
      
      // Start speaking animation
      setIsSpeaking(true);
      setEmotion('happy');
      
      // Animate visemes
      animateVisemes(data.message);
      
      // Text-to-speech
      if (!isMuted && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(data.message);
        utterance.lang = 'tr-TR';
        utterance.rate = 0.9;
        utterance.pitch = 1.1;
        utterance.onend = () => {
          setIsSpeaking(false);
          setEmotion('neutral');
          setCurrentViseme('neutral');
        };
        speechSynthesis.speak(utterance);
      } else {
        setTimeout(() => {
          setIsSpeaking(false);
          setEmotion('neutral');
        }, Math.min(data.message.length * 80, 10000));
      }
      
      // Product recommendations handled by AI response parsing if needed
    }
  });
  
  const handleSend = useCallback(() => {
    if (!input.trim() || sendMessage.isPending) return;
    
    const userMessage: Message = {
      id: nanoid(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setEmotion('thinking');
    
    sendMessage.mutate({
      sessionId,
      message: input.trim(),
      context: context
    });
    
    setInput('');
  }, [input, sendMessage, sessionId, context]);
  
  const toggleListening = useCallback(() => {
    if (!recognitionRef.current) return;
    
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  }, [isListening]);
  
  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);
  
  if (isMinimized) {
    return (
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        onClick={() => setIsMinimized(false)}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-[#d4a5b1] shadow-lg flex items-center justify-center z-50 hover:scale-110 transition-transform"
      >
        <Sparkles className="w-6 h-6 text-white" />
      </motion.button>
    );
  }
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`
        ${isFullScreen 
          ? 'fixed inset-0 z-50' 
          : 'fixed bottom-6 right-6 w-[420px] h-[700px] z-50 rounded-2xl overflow-hidden shadow-2xl'
        }
        bg-[#0a0a0a] border border-white/10 flex flex-col
      `}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10 bg-black/50">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-[#d4a5b1] animate-pulse" />
          <div>
            <h3 className="text-white font-medium text-sm">NURTEN AI</h3>
            <p className="text-white/40 text-xs">Kuantum Satış Asistanı</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsMinimized(true)}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <Minimize2 className="w-4 h-4 text-white/60" />
          </button>
          {onClose && (
            <button 
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-4 h-4 text-white/60" />
            </button>
          )}
        </div>
      </div>
      
      {/* Avatar Section */}
      <div className="h-[280px] relative bg-gradient-to-b from-[#1a0b0e] to-[#0a0a0a]">
        <QuantumAvatar 
          speaking={isSpeaking}
          emotion={emotion}
          currentViseme={currentViseme}
          className="w-full h-full"
        />
        
        {/* Status badges */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-white/30 uppercase tracking-widest">
              {isSpeaking ? 'Konuşuyor...' : 'Hazır'}
            </span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`p-2 rounded-full transition-colors ${isMuted ? 'bg-red-500/20 text-red-400' : 'bg-white/10 text-white/60'}`}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Messages */}
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-4">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[85%] p-3 rounded-2xl ${
                    message.role === 'user' 
                      ? 'bg-[#d4a5b1] text-black rounded-br-sm' 
                      : 'bg-white/10 text-white rounded-bl-sm'
                  }`}
                >
                  <Streamdown className="text-sm leading-relaxed">
                    {message.content}
                  </Streamdown>
                  <span className="text-[10px] opacity-50 mt-1 block">
                    {message.timestamp.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {sendMessage.isPending && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="bg-white/10 p-3 rounded-2xl rounded-bl-sm">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-[#d4a5b1] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-[#d4a5b1] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-[#d4a5b1] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </ScrollArea>
      
      {/* Input */}
      <div className="p-4 border-t border-white/10 bg-black/50">
        <div className="flex gap-2">
          <button
            onClick={toggleListening}
            className={`p-3 rounded-xl transition-all ${
              isListening 
                ? 'bg-red-500 text-white animate-pulse' 
                : 'bg-white/10 text-white/60 hover:bg-white/20'
            }`}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>
          
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Mesajınızı yazın..."
            className="flex-1 bg-white/10 border-white/10 text-white placeholder:text-white/30 rounded-xl"
          />
          
          <Button
            onClick={handleSend}
            disabled={!input.trim() || sendMessage.isPending}
            className="bg-[#d4a5b1] hover:bg-[#c49aa6] text-black rounded-xl px-4"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
        
        {/* Quick actions */}
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
          {['Koleksiyonları göster', 'Yüzük öner', 'Fiyat aralığı'].map((action) => (
            <button
              key={action}
              onClick={() => setInput(action)}
              className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs text-white/60 hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              {action}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
