'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { progressApi, aiApi } from '@/lib/api';
import {
  Trophy,
  Flame,
  Zap,
  Compass,
  ArrowRight,
  Sparkles,
  BarChart2,
  CheckCircle,
  Gamepad2,
  Code2,
  Swords,
  BookOpen,
  MapPin,
  Lock,
  ChevronRight
} from 'lucide-react';

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const [data, setData] = useState<any>(null);
  const [recommendation, setRecommendation] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
      return;
    }

    if (user) {
      loadDashboard();
    }
  }, [user, authLoading]);

  const loadDashboard = async () => {
    try {
      const [dash, rec] = await Promise.all([
        progressApi.getDashboard(),
        aiApi.getRecommendation().catch(() => null),
      ]);
      setData(dash);
      setRecommendation(rec);
    } catch (err) {
      console.error('Error loading dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
        <div style={{ fontSize: '3rem', animation: 'pulseGlow 1.5s infinite' }}>🐍</div>
        <p style={{ marginTop: '16px', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          Loading your Python adventure dashboard...
        </p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '60px 0' }}>
        <p>Could not load dashboard data. Please try logging in again.</p>
        <Link href="/login" className="btn-primary" style={{ marginTop: '20px' }}>
          Go to Login
        </Link>
      </div>
    );
  }

  const currentTopicId = data.current_topic_id || 'topic-intro-python';

  return (
    <div className="container" style={{ paddingBottom: '60px' }}>
      {/* Top Welcome Banner */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '20px',
        marginBottom: '28px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            fontSize: '2.5rem',
            width: '64px',
            height: '64px',
            borderRadius: '18px',
            background: 'var(--bg-muted)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid var(--border-subtle)',
            boxShadow: 'var(--shadow-sm)'
          }}>
            {data.avatar || '🐍'}
          </div>
          <div>
            <h1 style={{ fontSize: '1.85rem', fontWeight: 800, margin: '0 0 4px 0', letterSpacing: '-0.02em' }}>
              Welcome back, {data.username}! 👋
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: 0 }}>
              <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>{data.level_title}</span> • Mode: Beginner Realm
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <Link href="/worlds" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Compass size={18} />
            <span>Continue Journey</span>
          </Link>
        </div>
      </div>

      {/* Stats Cards Row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '16px',
        marginBottom: '28px'
      }}>
        {/* Level & XP */}
        <div className="glass-panel" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>PLAYER LEVEL</span>
            <Zap size={18} color="#f59e0b" />
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 900, color: 'var(--text-main)' }}>Level {data.level}</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
            {data.xp} Total XP ({data.xp_to_next_level} XP to Level {data.level + 1})
          </div>
          <div style={{
            width: '100%',
            height: '8px',
            background: 'var(--bg-subtle)',
            borderRadius: '999px',
            overflow: 'hidden',
            marginTop: '12px'
          }}>
            <div style={{
              width: `${data.xp_progress_percentage}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #f59e0b, #10b981)',
              borderRadius: '999px',
              transition: 'width 0.4s ease'
            }} />
          </div>
        </div>

        {/* Streak */}
        <div className="glass-panel" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>DAILY STREAK</span>
            <Flame size={18} color="#ef4444" />
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 900, color: '#ef4444' }}>
            {data.streak_days} Day{data.streak_days === 1 ? '' : 's'} 🔥
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Daily commitment bonus active
          </div>
        </div>

        {/* Mastery Progress */}
        <div className="glass-panel" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>TOPIC MASTERY</span>
            <CheckCircle size={18} color="#10b981" />
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 900, color: '#10b981' }}>
            {data.mastered_topics_count} / {data.total_topics_count}
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
            {data.overall_progress_percentage}% Beginner Realm mastered
          </div>
        </div>
      </div>

      {/* Quick Action Navigation Hub */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '14px',
        marginBottom: '28px'
      }}>
        <Link
          href="/worlds"
          className="glass-panel"
          style={{
            padding: '16px 20px',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            transition: 'all 0.2s ease',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <div style={{ fontSize: '1.6rem' }}>🗺️</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-main)' }}>World Map</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Explore all 7 worlds</div>
          </div>
        </Link>

        <Link
          href={`/game/${currentTopicId}`}
          className="glass-panel"
          style={{
            padding: '16px 20px',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            transition: 'all 0.2s ease',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <div style={{ fontSize: '1.6rem' }}>🎮</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-main)' }}>Game Arena</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Red Ball & Froggy</div>
          </div>
        </Link>

        <Link
          href={`/code/${currentTopicId}`}
          className="glass-panel"
          style={{
            padding: '16px 20px',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            transition: 'all 0.2s ease',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <div style={{ fontSize: '1.6rem' }}>💻</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-main)' }}>Code Challenge</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Solve & test live</div>
          </div>
        </Link>

        <Link
          href="/boss/world-beginner-boss"
          className="glass-panel"
          style={{
            padding: '16px 20px',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            transition: 'all 0.2s ease',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <div style={{ fontSize: '1.6rem' }}>🐉</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-main)' }}>Boss Battle</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Pythos Finale</div>
          </div>
        </Link>
      </div>

      {/* Main Grid: Active Mission Milestone & AI Guidance */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
        gap: '24px',
        marginBottom: '32px'
      }}>
        {/* Current Active Quest with Step Navigator */}
        <div className="glass-panel" style={{ padding: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary)' }}>
              <BookOpen size={18} />
              <span style={{ fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase' }}>CURRENT OBJECTIVE</span>
            </div>
            <span className="badge badge-xp">Active World</span>
          </div>

          <h2 style={{ fontSize: '1.45rem', fontWeight: 800, margin: '0 0 6px 0', color: 'var(--text-main)' }}>
            {data.current_topic_title || 'Introduction & Syntax'}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: '0 0 20px 0' }}>
            Realm: <strong>{data.current_world_name || 'Python Foundations'}</strong>
          </p>

          {/* 4-Step Learning Pipeline for Current Objective */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
            <Link
              href={`/learn/${currentTopicId}`}
              style={{
                textDecoration: 'none',
                background: 'var(--bg-muted)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '8px',
                padding: '10px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--text-main)',
                fontSize: '0.85rem',
                fontWeight: 600
              }}
            >
              <span>📖</span>
              <span>1. Lesson</span>
            </Link>

            <Link
              href={`/game/${currentTopicId}`}
              style={{
                textDecoration: 'none',
                background: 'var(--bg-muted)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '8px',
                padding: '10px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--text-main)',
                fontSize: '0.85rem',
                fontWeight: 600
              }}
            >
              <span>🎮</span>
              <span>2. Play Game</span>
            </Link>

            <Link
              href={`/code/${currentTopicId}`}
              style={{
                textDecoration: 'none',
                background: 'var(--bg-muted)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '8px',
                padding: '10px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--text-main)',
                fontSize: '0.85rem',
                fontWeight: 600
              }}
            >
              <span>💻</span>
              <span>3. Code Challenge</span>
            </Link>

            <Link
              href={`/assess/${currentTopicId}`}
              style={{
                textDecoration: 'none',
                background: 'var(--bg-muted)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '8px',
                padding: '10px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--text-main)',
                fontSize: '0.85rem',
                fontWeight: 600
              }}
            >
              <span>🏆</span>
              <span>4. Assessment</span>
            </Link>
          </div>

          <Link
            href={`/learn/${currentTopicId}`}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            <span>Resume Interactive Topic</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* AI Learning Recommendation */}
        {recommendation ? (
          <div className="glass-panel" style={{
            padding: '28px',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.08), rgba(16, 185, 129, 0.04))',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', color: 'var(--color-primary)' }}>
                <Sparkles size={18} />
                <span style={{ fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase' }}>AI TUTOR ADVICE</span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 8px 0', color: 'var(--text-main)' }}>
                {recommendation.recommended_topic_title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.5, margin: '0 0 14px 0' }}>
                {recommendation.reason}
              </p>
              <div style={{
                fontSize: '0.85rem',
                color: 'var(--text-main)',
                fontWeight: 600,
                background: 'rgba(99, 102, 241, 0.12)',
                padding: '8px 12px',
                borderRadius: '6px',
                marginBottom: '20px'
              }}>
                💡 {recommendation.suggested_action}
              </div>
            </div>

            <Link
              href={`/learn/${recommendation.recommended_topic_id}`}
              className="btn-secondary"
              style={{ width: '100%', justifyContent: 'center', fontSize: '0.9rem' }}
            >
              <span>Practice Recommended Concept</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="glass-panel" style={{ padding: '28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', color: 'var(--color-primary)' }}>
              <Sparkles size={18} />
              <span style={{ fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase' }}>QUICK TIP</span>
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '0 0 8px 0' }}>
              Consistency is Key!
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, margin: '0 0 20px 0' }}>
              Completing just one topic each day keeps your streak burning hot and earns bonus XP towards the Master Python level title.
            </p>
            <Link href="/worlds" className="btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
              <span>View World Roadmap</span>
            </Link>
          </div>
        )}
      </div>

      {/* Two Column Section: Full 7-Topic Skill Profile & Achievements */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
        gap: '24px'
      }}>
        {/* Python Skill Profile (All 7 Curriculum Topics) */}
        <div className="glass-panel" style={{ padding: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BarChart2 size={20} color="var(--color-accent-cyan)" />
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, margin: 0 }}>Python Skill Profile</h2>
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>7 Core Modules</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {data.skills?.map((skill: any) => (
              <div key={skill.topic_id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
                  <span style={{ color: 'var(--text-main)' }}>{skill.topic_title}</span>
                  <span style={{
                    color: skill.percentage >= 70 ? 'var(--color-accent-green)' : skill.percentage > 0 ? 'var(--color-primary)' : 'var(--text-muted)',
                    fontWeight: 700
                  }}>
                    {skill.percentage}%
                  </span>
                </div>
                <div style={{
                  width: '100%',
                  height: '7px',
                  background: 'var(--bg-muted)',
                  borderRadius: '999px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${Math.max(skill.percentage, 4)}%`,
                    height: '100%',
                    background: skill.percentage >= 70 ? 'var(--color-accent-green)' : 'var(--color-primary)',
                    borderRadius: '999px',
                    transition: 'width 0.5s ease'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Badges & Achievements */}
        <div className="glass-panel" style={{ padding: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Trophy size={20} color="#f59e0b" />
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, margin: 0 }}>Badges & Achievements</h2>
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Unlock via Quests</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '14px' }}>
            {data.recent_achievements?.map((ach: any) => (
              <div
                key={ach.id}
                style={{
                  background: ach.unlocked ? 'rgba(245, 158, 11, 0.08)' : 'var(--bg-muted)',
                  border: `1px solid ${ach.unlocked ? 'rgba(245, 158, 11, 0.3)' : 'var(--border-subtle)'}`,
                  borderRadius: 'var(--radius-md)',
                  padding: '16px 12px',
                  textAlign: 'center',
                  opacity: ach.unlocked ? 1 : 0.6,
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ fontSize: '1.8rem', marginBottom: '6px' }}>{ach.icon}</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '2px', color: 'var(--text-main)' }}>
                  {ach.title}
                </div>
                <div style={{ fontSize: '0.75rem', color: ach.unlocked ? 'var(--color-accent-gold)' : 'var(--text-muted)', fontWeight: 600 }}>
                  {ach.unlocked ? `+${ach.xp_bonus} XP` : 'Locked'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
