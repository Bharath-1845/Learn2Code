'use client';

import React, { useState, useEffect } from 'react';
import { RotateCcw, HelpCircle, Trophy, Play, CheckCircle2, AlertCircle, Sparkles, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface FroggyGameProps {
  topicId: string;
  onComplete: (score: number) => void;
}

interface FroggyMission {
  id: number;
  title: string;
  instructions: string;
  codeTemplate: string;
  expectedToken: string;
  options: string[];
  hint: string;
  startFrogIndex: number;
  targetLilypadIndex: number;
  explanation: string;
}

// 5 Lilypad Slots across the pond: indices [0], [1], [2], [3], [4]
const LILYPAD_POSITIONS = [
  { x: 12, y: 55, label: '[0]', lotus: false },
  { x: 30, y: 30, label: '[1]', lotus: false },
  { x: 50, y: 60, label: '[2]', lotus: false },
  { x: 70, y: 35, label: '[3]', lotus: false },
  { x: 88, y: 58, label: '[4]', lotus: true },
];

export default function FroggyGame({ topicId, onComplete }: FroggyGameProps) {
  // Topic-specific progressive missions
  const getMissionsForTopic = (): FroggyMission[] => {
    if (topicId.includes('operators')) {
      return [
        {
          id: 1,
          title: 'Mission 1: Addition Hop',
          instructions: 'Kermit is at pad [0] and needs to reach pad [3]. Complete the arithmetic expression to calculate the target pad index:',
          codeTemplate: 'target_pad = lilypads[1 + ?]',
          expectedToken: '2',
          options: ['2', '3', '1', '4'],
          hint: '1 + 2 equals 3, which lands Kermit onto lilypad [3]!',
          startFrogIndex: 0,
          targetLilypadIndex: 3,
          explanation: '1 + 2 evaluates to 3, successfully navigating to lilypads[3]!'
        },
        {
          id: 2,
          title: 'Mission 2: Floor Division Leap',
          instructions: 'Kermit must jump across to lilypad [2]. Which Python floor division (//) expression yields 2?',
          codeTemplate: 'target_pad = lilypads[?]',
          expectedToken: '5 // 2',
          options: ['5 // 2', '5 / 2', '5 % 2', '2 ** 2'],
          hint: 'Floor division // discards decimals: 5 // 2 = 2!',
          startFrogIndex: 0,
          targetLilypadIndex: 2,
          explanation: '5 // 2 evaluates to integer 2 (floor division rounds down)!'
        },
        {
          id: 3,
          title: 'Mission 3: Modulus Remainder',
          instructions: 'Reach the golden lotus at pad [4]! Which modulus (%) expression evaluates to 4?',
          codeTemplate: 'target_pad = lilypads[?]',
          expectedToken: '14 % 5',
          options: ['14 % 5', '14 // 5', '14 / 5', '14 - 5'],
          hint: '14 divided by 5 leaves a remainder of 4 (5 * 2 = 10, plus 4)!',
          startFrogIndex: 1,
          targetLilypadIndex: 4,
          explanation: '14 % 5 gives 4, targeting lilypads[4]!'
        },
        {
          id: 4,
          title: 'Mission 4: Exponentiation Rocket',
          instructions: 'Kermit is at [0] and needs to leap to the final lilypad [4]. Which power operator (**) expression evaluates to 4?',
          codeTemplate: 'target_pad = lilypads[?]',
          expectedToken: '2 ** 2',
          options: ['2 ** 2', '2 ^ 2', '2 * 2', '4 ** 1'],
          hint: 'In Python, ** calculates powers. 2 ** 2 is 4!',
          startFrogIndex: 0,
          targetLilypadIndex: 4,
          explanation: '2 ** 2 computes 4 in Python!'
        }
      ];
    }

    if (topicId.includes('conditions')) {
      return [
        {
          id: 1,
          title: 'Mission 1: If Condition Leap',
          instructions: 'Kermit is ready to jump if energy is sufficient. Which Boolean expression evaluates to True when energy = 100?',
          codeTemplate: 'if energy > ?: frog.leap_to(lilypad[2])',
          expectedToken: '50',
          options: ['50', '150', '200', '100'],
          hint: '100 > 50 is True, triggering the jump!',
          startFrogIndex: 0,
          targetLilypadIndex: 2,
          explanation: '100 > 50 evaluates to True!'
        },
        {
          id: 2,
          title: 'Mission 2: Equality Check',
          instructions: 'Direct the green frog to the lotus at pad [4] by checking its color:',
          codeTemplate: 'if frog.color == "?": frog.leap_to(lilypad[4])',
          expectedToken: 'green',
          options: ['green', 'red', 'yellow', 'blue'],
          hint: 'Kermit is green! frog.color == "green" evaluates to True.',
          startFrogIndex: 0,
          targetLilypadIndex: 4,
          explanation: 'frog.color == "green" matches Kermit!'
        },
        {
          id: 3,
          title: 'Mission 3: Logical AND Filter',
          instructions: 'Hop to pad [3] only if Kermit has energy AND has reached level 3:',
          codeTemplate: 'if has_energy and level >= ?: frog.leap_to(lilypad[3])',
          expectedToken: '3',
          options: ['3', '10', '99', '0'],
          hint: 'Both conditions must be True. level >= 3 evaluates to True!',
          startFrogIndex: 1,
          targetLilypadIndex: 3,
          explanation: 'Logical and requires both sides to be True.'
        },
        {
          id: 4,
          title: 'Mission 4: Inverted NOT Guard',
          instructions: 'Jump to the final lotus pad [4] if the pond is NOT stormy:',
          codeTemplate: 'if not ?: frog.leap_to(lilypad[4])',
          expectedToken: 'is_stormy',
          options: ['is_stormy', 'is_sunny', 'has_energy', 'can_jump'],
          hint: 'not False evaluates to True! If is_stormy is False, not is_stormy is True.',
          startFrogIndex: 0,
          targetLilypadIndex: 4,
          explanation: 'not False inverts to True, enabling the leap!'
        }
      ];
    }

    if (topicId.includes('loops')) {
      return [
        {
          id: 1,
          title: 'Mission 1: Range Counter',
          instructions: 'Kermit needs to take 3 hops to reach pad [3]. How many iterations does range(3) perform?',
          codeTemplate: 'for hop in range(?): frog.hop()',
          expectedToken: '3',
          options: ['3', '2', '4', '1'],
          hint: 'range(3) produces 0, 1, 2 — exactly 3 hops!',
          startFrogIndex: 0,
          targetLilypadIndex: 3,
          explanation: 'range(3) executes exactly 3 times!'
        },
        {
          id: 2,
          title: 'Mission 2: Range Start & Stop',
          instructions: 'Start hopping from pad [1] to pad [4]. Which range(start, stop) covers indices 1, 2, 3?',
          codeTemplate: 'for pad in range(1, ?): frog.hop()',
          expectedToken: '5',
          options: ['5', '4', '3', '2'],
          hint: 'range(start, stop) excludes the stop value! To include 4, stop must be 5.',
          startFrogIndex: 1,
          targetLilypadIndex: 4,
          explanation: 'range(1, 5) stops right after 4!'
        },
        {
          id: 3,
          title: 'Mission 3: While Loop Condition',
          instructions: 'Keep hopping while current position is less than target pad [3]:',
          codeTemplate: 'while frog.pos < ?: frog.hop()',
          expectedToken: '3',
          options: ['3', '0', '1', '10'],
          hint: 'The loop stops once frog.pos reaches 3!',
          startFrogIndex: 0,
          targetLilypadIndex: 3,
          explanation: 'while frog.pos < 3 stops at pad 3!'
        },
        {
          id: 4,
          title: 'Mission 4: Break on Target',
          instructions: 'Stop immediately once Kermit lands on the lotus pad [4]:',
          codeTemplate: 'if frog.pos == 4: ?',
          expectedToken: 'break',
          options: ['break', 'continue', 'pass', 'return'],
          hint: 'break terminates the loop immediately upon reaching the target!',
          startFrogIndex: 0,
          targetLilypadIndex: 4,
          explanation: 'break exits the loop cleanly.'
        }
      ];
    }

    // Default / Collections: Python List Indexing & Slicing (The classic Flexbox Froggy Python equivalent)
    return [
      {
        id: 1,
        title: 'Mission 1: Python Zero-Indexing',
        instructions: 'In Python, lists are zero-indexed. Which index accesses the very first lilypad [0]?',
        codeTemplate: 'kermit.target = lilypads[?]',
        expectedToken: '0',
        options: ['0', '1', '-1', 'first'],
        hint: 'In Python, the first item in any sequence is always at index 0.',
        startFrogIndex: 3,
        targetLilypadIndex: 0,
        explanation: 'lilypads[0] accesses the first lilypad!'
      },
      {
        id: 2,
        title: 'Mission 2: Negative Indexing',
        instructions: 'Guide Kermit directly to the lotus lilypad at the very end of the pond using Python negative indexing:',
        codeTemplate: 'kermit.target = lilypads[?]',
        expectedToken: '-1',
        options: ['-1', '0', '-2', '5'],
        hint: 'Negative index -1 always references the last item in a Python list!',
        startFrogIndex: 0,
        targetLilypadIndex: 4,
        explanation: 'lilypads[-1] accesses the final element in the list!'
      },
      {
        id: 3,
        title: 'Mission 3: Middle Index Lookup',
        instructions: 'Hop across to the center lotus pad at index [2]:',
        codeTemplate: 'kermit.target = lilypads[?]',
        expectedToken: '2',
        options: ['2', '1', '3', '0'],
        hint: 'Pad [2] is accessed directly using index 2.',
        startFrogIndex: 0,
        targetLilypadIndex: 2,
        explanation: 'lilypads[2] targets the middle pad!'
      },
      {
        id: 4,
        title: 'Mission 4: Penultimate Negative Index',
        instructions: 'Jump to the second-to-last pad (index [3]) using negative indexing:',
        codeTemplate: 'kermit.target = lilypads[?]',
        expectedToken: '-2',
        options: ['-2', '-1', '-3', '3'],
        hint: '-1 is the last item, so -2 is the second-to-last item!',
        startFrogIndex: 1,
        targetLilypadIndex: 3,
        explanation: 'lilypads[-2] accesses the penultimate pad!'
      }
    ];
  };

  const missions = getMissionsForTopic();
  const [currentMissionIdx, setCurrentMissionIdx] = useState(0);
  const currentMission = missions[currentMissionIdx];

  // Frog Position state (0 to 4 corresponding to LILYPAD_POSITIONS)
  const [frogPosition, setFrogPosition] = useState<number>(currentMission.startFrogIndex);
  const [selectedToken, setSelectedToken] = useState<string | null>(null);
  const [isJumping, setIsJumping] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [gameWon, setGameWon] = useState(false);

  // Sync frog position when level changes
  useEffect(() => {
    setFrogPosition(currentMission.startFrogIndex);
    setSelectedToken(null);
    setIsCorrect(null);
    setIsJumping(false);
    setShowHint(false);
  }, [currentMissionIdx]);

  // Execute Froggy Leap
  const handleSelectOption = (opt: string) => {
    if (isJumping || isCorrect) return;
    setSelectedToken(opt);

    const matches = opt.trim().toLowerCase() === currentMission.expectedToken.trim().toLowerCase();

    setIsJumping(true);

    if (matches) {
      // Frog leaps to target lilypad
      setTimeout(() => {
        setFrogPosition(currentMission.targetLilypadIndex);
        setIsCorrect(true);
        setIsJumping(false);
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 },
        });
      }, 400);
    } else {
      // Frog does small incorrect hop
      setTimeout(() => {
        setIsCorrect(false);
        setIsJumping(false);
      }, 400);
    }
  };

  const handleNextMission = () => {
    if (currentMissionIdx + 1 < missions.length) {
      setCurrentMissionIdx(prev => prev + 1);
    } else {
      setGameWon(true);
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 },
      });
      onComplete(1.0);
    }
  };

  const handleRestart = () => {
    setCurrentMissionIdx(0);
    setFrogPosition(missions[0].startFrogIndex);
    setSelectedToken(null);
    setIsCorrect(null);
    setIsJumping(false);
    setShowHint(false);
    setGameWon(false);
  };

  // Coordinates of current frog
  const currentFrogCoords = LILYPAD_POSITIONS[frogPosition] || LILYPAD_POSITIONS[0];

  return (
    <div style={{ maxWidth: '820px', margin: '0 auto' }}>
      {/* HUD Header Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 20px',
          background: 'rgba(15, 23, 42, 0.9)',
          backdropFilter: 'blur(12px)',
          borderRadius: '16px 16px 0 0',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderBottom: 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '1.4rem' }}>🐸</span>
          <div>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 800, margin: 0, color: 'var(--text-main)' }}>
              Python Froggy (PyFroggy)
            </h2>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              Interactive Python Leap • Real Lilypad Coordinates
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              background: 'rgba(16, 185, 129, 0.15)',
              color: '#10b981',
              padding: '4px 12px',
              borderRadius: '999px',
              fontSize: '0.85rem',
              fontWeight: 700,
            }}
          >
            Mission {currentMissionIdx + 1} of {missions.length}
          </div>

          <button
            onClick={handleRestart}
            title="Restart Froggy"
            style={{
              background: 'var(--bg-muted)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '8px',
              padding: '6px 10px',
              color: 'var(--text-main)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.78rem',
              fontWeight: 600,
            }}
          >
            <RotateCcw size={13} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Pond Viewport & Interactive Code Panel */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(320px, 1.25fr) minmax(280px, 1fr)',
          borderRadius: '0 0 16px 16px',
          overflow: 'hidden',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
        }}
      >
        {/* =========================================================================
            LEFT: THE 2D VISUAL POND
           ========================================================================= */}
        <div
          style={{
            position: 'relative',
            minHeight: '380px',
            background: 'radial-gradient(ellipse at 50% 50%, #0369a1 0%, #075985 50%, #0c4a6e 100%)',
            overflow: 'hidden',
          }}
        >
          {/* Subtle Water Shimmer Waves */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.1) 0%, transparent 40%), radial-gradient(circle at 80% 70%, rgba(255, 255, 255, 0.08) 0%, transparent 45%)',
              pointerEvents: 'none',
            }}
          />

          {/* Lilypad Targets with Index Badges */}
          {LILYPAD_POSITIONS.map((lp, idx) => {
            const isTarget = idx === currentMission.targetLilypadIndex;
            const hasFrog = idx === frogPosition;

            return (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  left: `${lp.x}%`,
                  top: `${lp.y}%`,
                  transform: 'translate(-50%, -50%)',
                  width: '68px',
                  height: '68px',
                  borderRadius: '50%',
                  background: isTarget
                    ? 'radial-gradient(circle at 35% 35%, #10b981 0%, #064e3b 100%)'
                    : 'radial-gradient(circle at 35% 35%, #059669 0%, #064e3b 100%)',
                  border: isTarget ? '3px solid #f59e0b' : '2px solid rgba(255, 255, 255, 0.25)',
                  boxShadow: isTarget ? '0 0 20px rgba(245, 158, 11, 0.5)' : '0 8px 18px rgba(0, 0, 0, 0.3)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 1,
                  transition: 'all 0.3s ease',
                }}
              >
                {/* Index Pill Label */}
                <div
                  style={{
                    position: 'absolute',
                    top: '-18px',
                    background: isTarget ? '#f59e0b' : 'rgba(15, 23, 42, 0.85)',
                    color: isTarget ? '#0f172a' : '#94a3b8',
                    padding: '1px 6px',
                    borderRadius: '4px',
                    fontSize: '0.72rem',
                    fontFamily: 'var(--font-code)',
                    fontWeight: 700,
                  }}
                >
                  {lp.label}
                </div>

                {/* Lotus Blossom */}
                <span style={{ fontSize: '1.25rem', opacity: hasFrog ? 0.3 : 0.9 }}>
                  {lp.lotus ? '🪷' : '🍃'}
                </span>
              </div>
            );
          })}

          {/* Kermit the Animated Frog Actor */}
          <div
            style={{
              position: 'absolute',
              left: `${currentFrogCoords.x}%`,
              top: `${currentFrogCoords.y}%`,
              transform: isJumping
                ? 'translate(-50%, -90px) scale(1.2)'
                : 'translate(-50%, -50%) scale(1)',
              width: '56px',
              height: '56px',
              borderRadius: '50% 50% 45% 45%',
              background: 'radial-gradient(circle at 35% 30%, #86efac 0%, #22c55e 65%, #15803d 100%)',
              boxShadow: isJumping ? '0 28px 30px rgba(0, 0, 0, 0.5)' : '0 8px 16px rgba(0, 0, 0, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
              transition: 'left 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), top 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.25s ease',
            }}
          >
            {/* Frog Eyes */}
            <div style={{ display: 'flex', gap: '12px', position: 'absolute', top: '-6px' }}>
              <div
                style={{
                  width: '14px',
                  height: '14px',
                  borderRadius: '50%',
                  background: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                }}
              >
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#000000' }} />
              </div>
              <div
                style={{
                  width: '14px',
                  height: '14px',
                  borderRadius: '50%',
                  background: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                }}
              >
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#000000' }} />
              </div>
            </div>

            {/* Frog Smile */}
            <div
              style={{
                width: '16px',
                height: '6px',
                borderBottom: '2px solid rgba(0, 0, 0, 0.7)',
                borderRadius: '0 0 10px 10px',
                marginTop: '10px',
              }}
            />
            <span style={{ fontSize: '0.65rem', fontWeight: 800, color: '#ffffff', marginTop: '3px' }}>
              Kermit
            </span>
          </div>

          {/* Pond Bottom Foliage Decor */}
          <div
            style={{
              position: 'absolute',
              bottom: '12px',
              left: '16px',
              right: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              zIndex: 2,
              opacity: 0.6,
              pointerEvents: 'none',
            }}
          >
            <span style={{ fontSize: '1.2rem' }}>🌿</span>
            <span style={{ fontSize: '1.2rem' }}>🌸</span>
            <span style={{ fontSize: '1.2rem' }}>🌿</span>
          </div>
        </div>

        {/* =========================================================================
            RIGHT: PYTHON CODE LEAP CONTROLS
           ========================================================================= */}
        <div
          style={{
            background: 'var(--bg-surface)',
            padding: '24px 22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, margin: 0, color: 'var(--text-main)' }}>
                {currentMission.title}
              </h3>
              <button
                onClick={() => setShowHint(!showHint)}
                title="Toggle Hint"
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-accent-gold)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  cursor: 'pointer',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                }}
              >
                <HelpCircle size={15} />
                <span>Hint</span>
              </button>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5, marginBottom: '14px' }}>
              {currentMission.instructions}
            </p>

            {/* Hint Box */}
            {showHint && (
              <div
                style={{
                  background: 'rgba(245, 158, 11, 0.1)',
                  border: '1px solid rgba(245, 158, 11, 0.3)',
                  color: 'var(--color-accent-gold)',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  fontSize: '0.82rem',
                  marginBottom: '14px',
                }}
              >
                💡 {currentMission.hint}
              </div>
            )}

            {/* Error Message */}
            {isCorrect === false && (
              <div
                style={{
                  background: 'rgba(239, 68, 68, 0.12)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  color: '#ef4444',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  fontSize: '0.82rem',
                  marginBottom: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <AlertCircle size={16} />
                <span>Kermit splashed into the water! Check the index and try again.</span>
              </div>
            )}

            {/* Python Code Command Box */}
            <div
              style={{
                background: '#0b0f19',
                border: '1px solid var(--border-subtle)',
                borderRadius: '10px',
                padding: '14px 16px',
                marginBottom: '16px',
                fontFamily: 'var(--font-code)',
                fontSize: '0.92rem',
              }}
            >
              <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem', marginBottom: '6px' }}>
                # Python Leap Command:
              </div>
              <div style={{ color: '#cdd6f4' }}>
                {currentMission.codeTemplate.replace('?', selectedToken || '?')}
              </div>
            </div>

            {/* Code Token Option Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                SELECT REPLACEMENT VALUE:
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {currentMission.options.map((opt, oIdx) => {
                  const isSelected = selectedToken === opt;
                  let bg = 'var(--bg-muted)';
                  let border = 'var(--border-subtle)';

                  if (isSelected) {
                    if (isCorrect === true) {
                      bg = 'rgba(16, 185, 129, 0.25)';
                      border = '#10b981';
                    } else if (isCorrect === false) {
                      bg = 'rgba(239, 68, 68, 0.25)';
                      border = '#ef4444';
                    } else {
                      bg = 'rgba(99, 102, 241, 0.2)';
                      border = 'var(--color-primary)';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      disabled={isCorrect === true || isJumping}
                      onClick={() => handleSelectOption(opt)}
                      style={{
                        padding: '10px 14px',
                        borderRadius: '8px',
                        background: bg,
                        border: `1px solid ${border}`,
                        color: 'var(--text-main)',
                        fontSize: '0.88rem',
                        fontFamily: 'var(--font-code)',
                        fontWeight: 700,
                        textAlign: 'center',
                        cursor: isCorrect === true ? 'default' : 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div>
            {isCorrect === true && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: 'var(--color-accent-green)',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                  }}
                >
                  <CheckCircle2 size={18} />
                  <span>Kermit successfully landed on the lilypad!</span>
                </div>

                <button
                  onClick={handleNextMission}
                  className="btn-primary"
                  style={{ width: '100%', padding: '12px', fontSize: '0.95rem' }}
                >
                  <span>
                    {currentMissionIdx + 1 < missions.length ? 'Next Froggy Mission' : 'Claim Froggy Victory!'}
                  </span>
                  <ArrowRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Victory Celebration Overlay */}
      {gameWon && (
        <div
          style={{
            marginTop: '20px',
            padding: '24px',
            background: 'rgba(16, 185, 129, 0.12)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            borderRadius: '16px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>🎉</div>
          <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-accent-green)', marginBottom: '6px' }}>
            All Froggy Missions Mastered!
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '14px' }}>
            Kermit hopped across every lilypad with flawless Python syntax!
          </p>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: 'var(--color-accent-gold)',
              fontWeight: 700,
              fontSize: '1rem',
            }}
          >
            <Trophy size={18} />
            <span>+50 XP Awarded</span>
          </div>
        </div>
      )}
    </div>
  );
}
