'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { DotoChat } from './doto-chat';
import { useDoto } from './doto-provider';

export function Mascot() {
  const { toggleChat } = useDoto();
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    const welcomeTimeout = setTimeout(() => {
      setShowWelcome(true);
    }, 2000); // Show after 2 seconds

    const hideTimeout = setTimeout(() => {
      setShowWelcome(false);
    }, 8000); // Hide after 6 more seconds

    return () => {
      clearTimeout(welcomeTimeout);
      clearTimeout(hideTimeout);
    };
  }, []);

  return (
    <>
      <div className="fixed bottom-4 right-6 z-50">
        {showWelcome && (
          <div className="absolute bottom-full right-0 mb-2 w-max rounded-lg bg-card p-3 text-sm shadow-lg">
            <p>Hi there! Click me if you need help. 👋</p>
          </div>
        )}
        <button
          onClick={toggleChat}
          className="transition-transform duration-300 ease-in-out hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
          aria-label="Toggle DOTO chat"
        >
          <Image
            src="/MascotforDon8Food (1).png"
            alt="DOTO Mascot"
            width={80}
            height={120}
            className="drop-shadow-2xl"
            priority
          />
        </button>
      </div>
      <DotoChat />
    </>
  );
}
