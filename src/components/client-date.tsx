"use client";

import { useState, useEffect } from 'react';

export function ClientDate() {
  const [date, setDate] = useState('');

  useEffect(() => {
    setDate(new Date().toLocaleDateString());
  }, []);

  if (!date) {
    // You can return a placeholder or null while waiting for the client to mount
    return null;
  }

  return <>{date}</>;
}
