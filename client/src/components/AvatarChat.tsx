import { useState, useRef, useEffect, useCallback } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar3D } from './Avatar3D';
import { Send, Mic, MicOff, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { nanoid } from 'nanoid';
import { Streamdown } from 'streamdown';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface AvatarChatProps {
  context?: {
    currentPage?: string;
    viewingProduct?: string;
    viewingCollection?: string;
  };
  onProductRecommendation?: (productSlug: string) => void;
}

export function AvatarChat({ context, onProductRecommendation }: AvatarChatProps) {
  const [sessionId] = useState(() => nanoid());
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [emotion, setEmotion] = useState('neutral');
  const [isListening, setIsListening] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const sendMessage = trpc.chat.send.useMutation({
    onSuccess: (data) => {
      const assistantMessage: Message = {
        id: nanoid(),
        role: 'assistant',
        content: data.message,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
      
      // Simulate speaking animation
      setIsSpeaking(true);
      setEmotion('happy');
      
      // Text-to-speech (if not muted)
      if (!isMuted && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(data.message);
        utterance.lang = 'tr-TR';
        utterance.rate = 0.9;
        utterance.pitch = 1.1;
        utterance.onend = () => {
          setIsSpeaking(false);
          setEmotion('neutral');
        };
        speechSynthesis.speak(utterance);
      } else {
        // Stop speaking after estimated time
        setTimeout(() => {
          setIsSpeaking(false);
          setEmotion('neutral');
        }, Math.min(data.message.length * 50, 5000));
      }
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
      context
    });
    
    setInput('');
  }, [input, sendMessage, sessionId, context]);
  
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  
  // Voice recognition
  const toggleListening = useCallback(() => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Tarayıcınız ses tanımayı desteklemiyor.');
      return;
    }
    
    if (isListening) {
      setIsListening(false);
      return;
    }
    
    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'tr-TR';
    recognition.continuous = false;
    recognition.interimResults = false;
    
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setIsListening(false);
    };
    
    recognition.start();
  }, [isListening]);
  
  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);
  
  // Welcome message
  useEffect(() => {
    const welcomeMessage: Message = {
      id: 'welcome',
      role: 'assistant',
      content: 'Merhaba! Ben Nurten, NURTEN 2026 mücevher koleksiyonunun satış asistanıyım. Size nasıl yardımcı olabilirim? Koleksiyonlarımız, taşlarımız veya özel tasarımlar hakkında sorularınızı yanıtlamaktan mutluluk duyarım. ✨',
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
  }, []);
  
  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-rose-50/50 to-amber-50/50 dark:from-rose-950/20 dark:to-amber-950/20 rounded-2xl overflow-hidden border border-rose-200/50 dark:border-rose-800/30">
      {/* Avatar Section */}
      <div className="relative h-64 md:h-80 bg-gradient-to-b from-rose-100/50 to-transparent dark:from-rose-900/20">
        <Avatar3D speaking={isSpeaking} emotion={emotion} />
        
        {/* Status indicator */}
        <div className="absolute bottom-4 left-4 flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${isSpeaking ? 'bg-green-500 animate-pulse' : 'bg-rose-400'}`} />
          <span className="text-sm text-rose-700 dark:text-rose-300 font-medium">
            {isSpeaking ? 'Konuşuyor...' : sendMessage.isPending ? 'Düşünüyor...' : 'Nurten'}
          </span>
        </div>
        
        {/* Audio controls */}
        <div className="absolute bottom-4 right-4 flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMuted(!isMuted)}
            className="bg-white/80 dark:bg-black/40 hover:bg-white dark:hover:bg-black/60"
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </Button>
        </div>
      </div>
      
      {/* Chat Messages */}
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                  message.role === 'user'
                    ? 'bg-rose-500 text-white rounded-br-sm'
                    : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-bl-sm shadow-sm border border-rose-100 dark:border-rose-800/30'
                }`}
              >
                {message.role === 'assistant' ? (
                  <Streamdown>{message.content}</Streamdown>
                ) : (
                  <p className="text-sm">{message.content}</p>
                )}
                <span className="text-xs opacity-60 mt-1 block">
                  {message.timestamp.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}
          
          {sendMessage.isPending && (
            <div className="flex justify-start">
              <div className="bg-white dark:bg-gray-800 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm border border-rose-100 dark:border-rose-800/30">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-rose-500 animate-pulse" />
                  <span className="text-sm text-gray-500">Düşünüyorum...</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
      
      {/* Input Section */}
      <div className="p-4 border-t border-rose-200/50 dark:border-rose-800/30 bg-white/50 dark:bg-black/20">
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleListening}
            className={`shrink-0 ${isListening ? 'bg-red-100 text-red-600 animate-pulse' : ''}`}
          >
            {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </Button>
          
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Mesajınızı yazın..."
            disabled={sendMessage.isPending}
            className="flex-1 bg-white dark:bg-gray-900 border-rose-200 dark:border-rose-800/50 focus:border-rose-400 focus:ring-rose-400"
          />
          
          <Button
            onClick={handleSend}
            disabled={!input.trim() || sendMessage.isPending}
            className="shrink-0 bg-rose-500 hover:bg-rose-600 text-white"
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
        
        {/* Quick suggestions */}
        <div className="flex flex-wrap gap-2 mt-3">
          {['Koleksiyonları göster', 'Taş özellikleri', 'Fiyat aralığı', 'Özel tasarım'].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => setInput(suggestion)}
              className="text-xs px-3 py-1.5 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 hover:bg-rose-200 dark:hover:bg-rose-800/40 transition-colors"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AvatarChat;
