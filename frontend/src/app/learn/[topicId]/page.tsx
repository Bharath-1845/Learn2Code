'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { curriculumApi } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { TOPIC_LESSONS } from '@/lib/topicLessons';
import MarkdownRenderer from '@/components/learn/MarkdownRenderer';
import InteractiveLab from '@/components/learn/InteractiveLab';
import CheatSheetTab from '@/components/learn/CheatSheetTab';
import AudioNarration from '@/components/learn/AudioNarration';
import {
  BookOpen,
  FlaskConical,
  Bookmark,
  CheckCircle,
  ArrowRight,
  HelpCircle,
  Lock,
  Clock,
  Sparkles,
  Zap,
  Play
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const topicId = params.topicId as string;
  const { addXp } = useAuth();

  const [activeTab, setActiveTab] = useState<'concept' | 'lab' | 'cheatsheet' | 'practice'>('concept');
  const [lesson, setLesson] = useState<any>(null);
  const [practices, setPractices] = useState<any[]>([]);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [practiceFeedback, setPracticeFeedback] = useState<any>(null);
  const [practicePassed, setPracticePassed] = useState(false);
  const [xpAwarded, setXpAwarded] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [customLabCode, setCustomLabCode] = useState<string | null>(null);

  // Look up rich topic data if available
  const richTopic = TOPIC_LESSONS[topicId];

  useEffect(() => {
    loadLessonAndPractice();
  }, [topicId]);

  const loadLessonAndPractice = async () => {
    try {
      const [les, pracs] = await Promise.all([
        curriculumApi.getLesson(topicId),
        curriculumApi.getMiniPractices(topicId),
      ]);
      setLesson(les);
      setPractices(pracs);

      curriculumApi.completeLesson(topicId).then((res) => {
        if (res?.practice_completed) {
          setPracticePassed(true);
        }
        if (res?.xp_awarded && res.xp_awarded > 0) {
          addXp(res.xp_awarded);
        }
      }).catch(() => {});
    } catch (err) {
      console.error('Failed to load lesson:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = (practiceId: string, option: any) => {
    setAnswers((prev) => ({ ...prev, [practiceId]: option }));
  };

  const handleSubmitPractices = async () => {
    setSubmitting(true);
    try {
      const res = await curriculumApi.submitMiniPractices(topicId, answers);
      setPracticeFeedback(res.feedback);
      setPracticePassed(res.passed);
      setXpAwarded(res.xp_awarded || 0);

      if (res.passed) {
        if (res.xp_awarded && res.xp_awarded > 0) {
          addXp(res.xp_awarded);
        }
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.7 }
        });
      }
    } catch (err) {
      console.error('Error submitting practice:', err);
    } finally {
      setSubmitting(false);
    }
  };

  // Called when a user clicks "Try in Lab" inside the markdown lesson
  const handleTryCodeInLab = (codeSnippet: string) => {
    setCustomLabCode(codeSnippet);
    setActiveTab('lab');
  };

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
        <div style={{ fontSize: '3rem', animation: 'pulseGlow 1.5s infinite' }}>📖</div>
        <p style={{ marginTop: '16px', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          Preparing Python Interactive Lesson...
        </p>
      </div>
    );
  }

  // Determine lesson title, subtitle, markdown content
  const topicTitle = richTopic?.title || lesson?.title || 'Python Topic';
  const topicSubtitle = richTopic?.subtitle || 'Learn, explore, and master key Python fundamentals through interactive demonstrations.';
  const topicIcon = richTopic?.icon || '⚡';
  const markdownToDisplay = richTopic?.markdownContent || lesson?.content_markdown || '# Lesson content loading...';
  const labStarterCode = customLabCode || richTopic?.starterLabCode || '# Write your Python code here:\nprint("Testing Python code...")\n';

  return (
    <div className="container" style={{ maxWidth: '960px', paddingBottom: '60px' }}>
      {/* Top Navigation Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <Link
          href="/worlds"
          style={{
            fontSize: '0.92rem',
            color: 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            textDecoration: 'none',
            fontWeight: 500
          }}
        >
          ← Back to World Map
        </Link>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <span className="badge badge-xp">Step 1 of 4: Learn & Practice</span>
          {practicePassed || practices.length === 0 ? (
            <Link href={`/game/${topicId}`} className="badge badge-success" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span>Next: Play Game 🎮</span>
              <ArrowRight size={14} />
            </Link>
          ) : (
            <span className="badge badge-locked" style={{ opacity: 0.7, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Lock size={12} /> Next: Game Locked
            </span>
          )}
        </div>
      </div>

      {/* Hero Banner Card */}
      <div
        className="glass-panel"
        style={{
          padding: '32px 36px',
          marginBottom: '28px',
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.08) 0%, rgba(245, 158, 11, 0.04) 100%), var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 500px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
              <span style={{ fontSize: '2.4rem', lineHeight: 1 }}>{topicIcon}</span>
              <h1 style={{ fontSize: '1.9rem', fontWeight: 800, margin: 0, color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
                {topicTitle}
              </h1>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6, margin: '0 0 16px 0' }}>
              {topicSubtitle}
            </p>

            {/* Meta Tags */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                <Clock size={15} />
                <span>{richTopic?.estimatedMinutes || 5} min read</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--color-accent-gold)', fontWeight: 600 }}>
                <Sparkles size={15} />
                <span>+{richTopic?.xpReward || 20} XP Reward</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--color-accent-green)', fontWeight: 600 }}>
                <Zap size={15} />
                <span>Interactive Learning</span>
              </div>
            </div>
          </div>

          {/* Audio Narration Tool */}
          <div style={{ alignSelf: 'center' }}>
            <AudioNarration textToRead={markdownToDisplay} />
          </div>
        </div>
      </div>

      {/* Interactive Tabs Bar */}
      <div className="lesson-nav-tabs">
        <button
          type="button"
          onClick={() => setActiveTab('concept')}
          className={`lesson-tab-btn ${activeTab === 'concept' ? 'active' : ''}`}
        >
          <BookOpen size={16} />
          <span>Concept Guide</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('lab')}
          className={`lesson-tab-btn ${activeTab === 'lab' ? 'active' : ''}`}
        >
          <FlaskConical size={16} />
          <span>Interactive Lab</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('cheatsheet')}
          className={`lesson-tab-btn ${activeTab === 'cheatsheet' ? 'active' : ''}`}
        >
          <Bookmark size={16} />
          <span>Cheat Sheet & Gotchas</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('practice')}
          className={`lesson-tab-btn ${activeTab === 'practice' ? 'active' : ''}`}
        >
          <HelpCircle size={16} />
          <span>Mini Practice {practices.length > 0 ? `(${practices.length})` : ''}</span>
          {practicePassed && <CheckCircle size={14} color="#10b981" />}
        </button>
      </div>

      {/* TAB 1: CONCEPT GUIDE */}
      {activeTab === 'concept' && (
        <div>
          <div className="glass-panel" style={{ padding: '36px', marginBottom: '28px' }}>
            <MarkdownRenderer
              content={markdownToDisplay}
              onTryCode={handleTryCodeInLab}
            />
          </div>

          {/* Bottom Callout to Switch to Lab or Practice */}
          <div
            className="glass-panel"
            style={{
              padding: '24px 30px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px',
              background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(16, 185, 129, 0.08) 100%)',
              border: '1px solid rgba(99, 102, 241, 0.25)'
            }}
          >
            <div>
              <h4 style={{ margin: '0 0 6px 0', fontSize: '1.1rem', fontWeight: 700 }}>
                Ready to experiment with real code?
              </h4>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Open the Interactive Lab to play with live widgets, or take the Mini Practice to unlock the Game Arena!
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setActiveTab('lab')}
                className="btn-secondary"
                style={{ padding: '10px 18px', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <FlaskConical size={16} />
                <span>Open Interactive Lab</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('practice')}
                className="btn-primary"
                style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <span>Take Mini Practice</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: INTERACTIVE LAB */}
      {activeTab === 'lab' && (
        <div>
          <InteractiveLab
            topicId={topicId}
            starterCode={labStarterCode}
          />
        </div>
      )}

      {/* TAB 3: CHEAT SHEET & GOTCHAS */}
      {activeTab === 'cheatsheet' && (
        <div>
          <CheatSheetTab
            cheatCards={richTopic?.cheatCards || []}
            pitfalls={richTopic?.pitfalls || []}
          />
        </div>
      )}

      {/* TAB 4: MINI PRACTICE */}
      {activeTab === 'practice' && (
        <div className="glass-panel" style={{ padding: '36px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <HelpCircle size={24} color="var(--color-accent-gold)" />
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, margin: 0 }}>
              Mini Practice Knowledge Check
            </h2>
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '28px' }}>
            Solve these rapid checks to verify your understanding before entering the game arena. You must answer all questions correctly to unlock the Game!
          </p>

          {practices.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)' }}>
              No practice questions for this topic yet. You can proceed directly to the game!
              <div style={{ marginTop: '16px' }}>
                <Link href={`/game/${topicId}`} className="btn-primary">
                  Enter Game Arena 🎮
                </Link>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              {practices.map((practice, pIdx) => {
                const fb = practiceFeedback?.[practice.id];
                return (
                  <div
                    key={practice.id}
                    style={{
                      background: 'var(--bg-muted)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-md)',
                      padding: '24px'
                    }}
                  >
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '8px' }}>
                      QUESTION {pIdx + 1} OF {practices.length}
                    </div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '14px', color: 'var(--text-main)' }}>
                      {practice.prompt}
                    </h3>

                    {practice.code_snippet && (
                      <pre style={{
                        background: 'var(--bg-app)',
                        padding: '14px 18px',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '0.95rem',
                        fontFamily: 'var(--font-code)',
                        overflowX: 'auto',
                        marginBottom: '18px',
                        border: '1px solid var(--border-subtle)'
                      }}>
                        <code>{practice.code_snippet}</code>
                      </pre>
                    )}

                    {/* Options */}
                    {practice.options && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {practice.options.map((opt: any, optIdx: number) => {
                          const isSelected = answers[practice.id] === opt;
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() => handleSelectOption(practice.id, opt)}
                              style={{
                                textAlign: 'left',
                                padding: '12px 18px',
                                borderRadius: 'var(--radius-sm)',
                                background: isSelected ? 'rgba(99, 102, 241, 0.15)' : 'var(--bg-surface)',
                                border: isSelected ? '2px solid var(--color-primary)' : '1px solid var(--border-subtle)',
                                color: 'var(--text-main)',
                                fontWeight: isSelected ? 600 : 400,
                                fontSize: '0.95rem',
                                transition: 'all var(--transition-fast)',
                                cursor: 'pointer'
                              }}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Feedback Message */}
                    {fb && (
                      <div style={{
                        marginTop: '16px',
                        padding: '12px 16px',
                        borderRadius: 'var(--radius-sm)',
                        background: fb.correct ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.12)',
                        border: `1px solid ${fb.correct ? '#10b981' : '#ef4444'}`,
                        color: fb.correct ? '#10b981' : '#ef4444',
                        fontSize: '0.92rem'
                      }}>
                        <strong>{fb.correct ? '✓ Correct!' : '✗ Not quite.'}</strong> {fb.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <button
              onClick={handleSubmitPractices}
              disabled={submitting || practices.length === 0}
              className="btn-primary"
              style={{ padding: '12px 28px' }}
            >
              <span>{submitting ? 'Checking...' : 'Check My Answers'}</span>
              <CheckCircle size={18} />
            </button>

            {practicePassed && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ color: 'var(--color-accent-green)', fontWeight: 700 }}>
                  🎉 Practice Passed! {xpAwarded > 0 ? `(+${xpAwarded} XP)` : ''}
                </span>
                <Link href={`/game/${topicId}`} className="btn-success" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span>Enter Game Arena</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
