'use client';

import { CornerDownLeft, Loader2, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { useDoto } from './doto-provider';
import { useEffect, useRef } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { cn } from '@/lib/utils';

export function DotoChat() {
  const {
    isChatOpen,
    messages,
    addMessage,
    isThinking,
    input,
    setInput,
  } = useDoto();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.trim()) {
      addMessage(input);
      setInput('');
    }
  };

  if (!isChatOpen) return null;

  return (
    <div className="fixed bottom-24 right-6 z-50">
      <Card className="w-[350px] shadow-2xl rounded-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <Sparkles className="h-5 w-5 text-primary" />
            Chat with DOTO
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div
            ref={scrollAreaRef}
            className="h-[400px] space-y-4 overflow-y-auto pr-4"
          >
            {messages.map((message, index) => (
              <div
                key={index}
                className={cn(
                  'flex items-start gap-3',
                  message.role === 'user' && 'flex-row-reverse'
                )}
              >
                <Avatar className="h-8 w-8">
                  {message.role === 'model' ? (
                    <>
                      <AvatarImage src="/MascotforDon8Food (1).png" alt="DOTO" />
                      <AvatarFallback>D</AvatarFallback>
                    </>
                  ) : (
                    <AvatarFallback>U</AvatarFallback>
                  )}
                </Avatar>
                <div
                  className={cn(
                    'max-w-[75%] rounded-2xl px-4 py-2 text-sm',
                    message.role === 'model'
                      ? 'bg-secondary'
                      : 'bg-primary text-primary-foreground'
                  )}
                >
                  <p>{message.content}</p>
                </div>
              </div>
            ))}
            {isThinking && (
              <div className="flex items-start gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/MascotforDon8Food (1).png" alt="DOTO" />
                  <AvatarFallback>D</AvatarFallback>
                </Avatar>
                <div className="flex items-center justify-center rounded-2xl bg-secondary px-4 py-2">
                  <Loader2 className="h-5 w-5 animate-spin text-primary" />
                </div>
              </div>
            )}
          </div>
          <form onSubmit={handleFormSubmit} className="relative mt-4">
            <Input
              placeholder="Ask DOTO anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isThinking}
            />
            <Button
              type="submit"
              size="icon"
              className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2"
              disabled={isThinking || !input.trim()}
            >
              <CornerDownLeft className="h-4 w-4" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
