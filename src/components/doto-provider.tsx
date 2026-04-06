'use client';

import { askDoto } from '@/lib/actions';
import {
  type ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

export type Message = {
  role: 'user' | 'model';
  content: string;
};

type DotoContextType = {
  messages: Message[];
  addMessage: (message: string) => void;
  isChatOpen: boolean;
  toggleChat: () => void;
  isThinking: boolean;
  input: string;
  setInput: (input: string) => void;
};

const DotoContext = createContext<DotoContextType | null>(null);

export function DotoProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [input, setInput] = useState('');

  const toggleChat = () => setIsChatOpen((prev) => !prev);

  const addMessage = async (content: string) => {
    const newMessage: Message = { role: 'user', content };
    const newMessages = [...messages, newMessage];
    setMessages(newMessages);
    setIsThinking(true);

    try {
      const result = await askDoto({
        message: content,
        history: messages,
      });
      setMessages((prev) => [
        ...prev,
        { role: 'model', content: result.response },
      ]);
    } catch (error) {
      console.error('Error asking DOTO:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          content: 'Sorry, I had a little trouble thinking. Please try again!',
        },
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  useEffect(() => {
    if (isChatOpen && messages.length === 0) {
      setIsThinking(true);
      setTimeout(() => {
        setMessages([
          {
            role: 'model',
            content:
              "Welcome to Don8Food! I'm DOTO. How can I help you today? You can ask me how to donate food, what our mission is, or how to get involved.",
          },
        ]);
        setIsThinking(false);
      }, 1000);
    }
  }, [isChatOpen, messages.length]);

  return (
    <DotoContext.Provider
      value={{
        messages,
        addMessage,
        isChatOpen,
        toggleChat,
        isThinking,
        input,
        setInput,
      }}
    >
      {children}
    </DotoContext.Provider>
  );
}

export const useDoto = () => {
  const context = useContext(DotoContext);
  if (!context) {
    throw new Error('useDoto must be used within a DotoProvider');
  }
  return context;
};
