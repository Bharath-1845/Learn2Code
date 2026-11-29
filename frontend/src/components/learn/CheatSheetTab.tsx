'use client';

import React from 'react';
import { CheatCard, Pitfall } from '@/lib/topicLessons';
import { Bookmark, AlertTriangle, CheckCircle, Zap } from 'lucide-react';

interface CheatSheetTabProps {
  cheatCards: CheatCard[];
  pitfalls: Pitfall[];
}

export default function CheatSheetTab({ cheatCards, pitfalls }: CheatSheetTabProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
      {/* High-Yield Reference Cards */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <Bookmark size={22} color="var(--color-primary)" />
          <h3 style={{ fontSize: '1.3rem', fontWeight: 800, margin: 0 }}>
            Quick Reference Cards
          </h3>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '20px' }}>
          High-yield summary cards with the essential syntax, rules, and return values you will need during coding challenges.
        </p>

        <div className="cheat-card-grid">
          {cheatCards.map((card, idx) => (
            <div key={idx} className="cheat-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700, margin: 0, color: 'var(--text-main)' }}>
                  {card.title}
                </h4>
                <span className="badge" style={{ fontSize: '0.75rem', background: 'rgba(99, 102, 241, 0.12)', color: 'var(--color-primary)' }}>
                  {card.category}
                </span>
              </div>

              <div style={{
                background: 'var(--bg-muted)',
                padding: '6px 10px',
                borderRadius: '6px',
                fontFamily: 'var(--font-code)',
                fontSize: '0.85rem',
                color: 'var(--color-primary)',
                fontWeight: 600,
                marginBottom: '10px'
              }}>
                {card.syntax}
              </div>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '12px' }}>
                {card.description}
              </p>

              <div style={{
                background: '#1e1e2e',
                borderRadius: '6px',
                padding: '10px 12px',
                fontSize: '0.82rem',
                fontFamily: 'var(--font-code)',
                color: '#cdd6f4'
              }}>
                <div style={{ color: '#a6adc8', fontSize: '0.75rem', marginBottom: '4px' }}>Example:</div>
                <div>{card.example}</div>
                <div style={{ marginTop: '6px', color: '#a6e3a1', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '4px' }}>
                  → Output: {card.output}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Common Pitfalls & Traps (Watch Out!) */}
      {pitfalls && pitfalls.length > 0 && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <AlertTriangle size={22} color="var(--color-accent-gold)" />
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800, margin: 0 }}>
              Common Pitfalls & Traps (Watch Out! ⚠️)
            </h3>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '20px' }}>
            Avoid these frequent mistakes that trip up new Python programmers!
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {pitfalls.map((pitfall, idx) => (
              <div
                key={idx}
                style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '24px',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '14px', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Zap size={18} color="var(--color-accent-gold)" />
                  {pitfall.title}
                </h4>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                  {/* Bad Code */}
                  <div style={{
                    background: 'rgba(239, 68, 68, 0.05)',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    borderRadius: '8px',
                    padding: '14px'
                  }}>
                    <div style={{ color: '#ef4444', fontWeight: 700, fontSize: '0.82rem', marginBottom: '8px' }}>
                      ❌ DON&apos;T DO THIS:
                    </div>
                    <pre style={{ margin: 0, fontFamily: 'var(--font-code)', fontSize: '0.88rem', color: '#ef4444', whiteSpace: 'pre-wrap' }}>
                      <code>{pitfall.badCode}</code>
                    </pre>
                  </div>

                  {/* Good Code */}
                  <div style={{
                    background: 'rgba(16, 185, 129, 0.05)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    borderRadius: '8px',
                    padding: '14px'
                  }}>
                    <div style={{ color: '#10b981', fontWeight: 700, fontSize: '0.82rem', marginBottom: '8px' }}>
                      ✅ DO THIS INSTEAD:
                    </div>
                    <pre style={{ margin: 0, fontFamily: 'var(--font-code)', fontSize: '0.88rem', color: '#10b981', whiteSpace: 'pre-wrap' }}>
                      <code>{pitfall.goodCode}</code>
                    </pre>
                  </div>
                </div>

                <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  💡 <strong>Why:</strong> {pitfall.explanation}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
