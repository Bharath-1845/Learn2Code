'use client';

import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Pause, Play } from 'lucide-react';

interface AudioNarrationProps {
  textToRead: string;
}

export default function AudioNarration({ textToRead }: AudioNarrationProps) {
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSupported(true);
    }
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!supported) return null;

  const cleanText = (raw: string) => {
    // Strip markdown formatting symbols for clean speech
    return raw
      .replace(/#+/g, '')
      .replace(/\*+/g, '')
      .replace(/`+/g, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/\|/g, ' ')
      .replace(/-{3,}/g, '')
      .slice(0, 1000); // Read the primary introductory overview
  };

  const handleSpeak = () => {
    if (paused) {
      window.speechSynthesis.resume();
      setPaused(false);
      setSpeaking(true);
      return;
    }

    if (speaking) {
      window.speechSynthesis.pause();
      setPaused(true);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(cleanText(textToRead));
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    utterance.onend = () => {
      setSpeaking(false);
      setPaused(false);
    };

    utterance.onerror = () => {
      setSpeaking(false);
      setPaused(false);
    };

    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
    setPaused(false);
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setPaused(false);
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <button
        type="button"
        onClick={handleSpeak}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          background: speaking && !paused ? 'var(--color-primary)' : 'var(--bg-surface)',
          color: speaking && !paused ? '#ffffff' : 'var(--text-secondary)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-full)',
          padding: '6px 14px',
          fontSize: '0.85rem',
          fontWeight: 600,
          cursor: 'pointer',
          transition: 'all var(--transition-fast)'
        }}
      >
        {speaking && !paused ? <Pause size={14} /> : <Volume2 size={14} />}
        <span>{speaking && !paused ? 'Pause Audio' : paused ? 'Resume' : 'Listen'}</span>
      </button>

      {speaking && (
        <button
          type="button"
          onClick={handleStop}
          title="Stop reading"
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '50%',
            width: '28px',
            height: '28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--color-accent-red)'
          }}
        >
          <VolumeX size={14} />
        </button>
      )}
    </div>
  );
}
