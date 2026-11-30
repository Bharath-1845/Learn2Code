'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Lock,
  CheckCircle,
  Play,
  ChevronRight,
  Swords,
  Sparkles,
  Trophy,
  Compass,
  MapPin,
  Flame,
  Star,
  BookOpen,
  Gamepad2,
  Code,
  Brain,
  X
} from 'lucide-react';

interface TopicData {
  id: string;
  title: string;
  slug?: string;
  lesson_completed?: boolean;
  practice_completed?: boolean;
  game_completed?: boolean;
  challenge_completed?: boolean;
  assessment_completed?: boolean;
  is_mastered?: boolean;
}

interface WorldData {
  id: string;
  world_number: number;
  name: string;
  slug: string;
  description: string;
  icon: string;
  theme_color: string;
  is_unlocked: boolean;
  is_completed: boolean;
  topics?: TopicData[];
}

interface ArchipelagoMapProps {
  worlds: WorldData[];
  bossInfo?: any;
  currentWorldId?: string;
}

export default function ArchipelagoMap({ worlds, bossInfo, currentWorldId }: ArchipelagoMapProps) {
  const [selectedWorldId, setSelectedWorldId] = useState<string | null>(null);
  const [hoveredWorldId, setHoveredWorldId] = useState<string | null>(null);
  const [showBossModal, setShowBossModal] = useState(false);

  // Map world data by world_number (1 to 7)
  const worldMap = new Map<number, WorldData>();
  worlds.forEach((w) => worldMap.set(w.world_number, w));

  const w1 = worldMap.get(1);
  const w2 = worldMap.get(2);
  const w3 = worldMap.get(3);
  const w4 = worldMap.get(4);
  const w5 = worldMap.get(5);
  const w6 = worldMap.get(6);
  const w7 = worldMap.get(7);

  // Calculate current active world if not explicitly provided
  const activeWorldNumber = (() => {
    for (let i = 1; i <= 7; i++) {
      const w = worldMap.get(i);
      if (w && w.is_unlocked && !w.is_completed) return i;
    }
    // If all completed
    if (worlds.length > 0 && worlds.every((w) => w.is_completed)) return 8; // Boss
    return 1;
  })();

  const allWorldsCompleted = worlds.length > 0 && worlds.every((w) => w.is_completed);

  // Selected world object
  const activeSelectedWorld = selectedWorldId
    ? worlds.find((w) => w.id === selectedWorldId) || null
    : null;

  // Island Coordinates on 1200 x 950 viewBox matching reference art:
  // 1: Foundations Island (Bottom-Left: 300, 770)
  // 2: Variables Sandstone Vault (Bottom-Right: 870, 780)
  // 3: Operator Colosseum (Mid-Right: 1040, 520)
  // 4: Decision Castle (Center: 580, 530)
  // 5: Loop Alpine Peaks (Top-Right: 840, 270)
  // 6: Collection Citadel (Mid-Left: 180, 550)
  // 7: Function Forge & Labyrinth (Top-Left: 290, 280)
  // Boss: Pythos Dragon Spire (Top-Left Mountain Peak: 340, 140)

  const handleIslandClick = (world?: WorldData) => {
    if (!world) return;
    setSelectedWorldId(world.id);
  };

  return (
    <div style={{ position: 'relative', width: '100%', userSelect: 'none' }}>
      {/* Visual Adventure Frame */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.1)',
          background: '#3aa6a8',
        }}
      >
        {/* SVG Archipelago Canvas */}
        <svg
          viewBox="0 0 1200 950"
          style={{
            display: 'block',
            width: '100%',
            height: 'auto',
            background: 'linear-gradient(180deg, #389d9f 0%, #3ca8a8 45%, #359899 100%)',
          }}
        >
          <defs>
            {/* Water Ripple Filter */}
            <linearGradient id="oceanShine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4cc2be" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#2c898c" stopOpacity="0.9" />
            </linearGradient>

            {/* Island Gradients */}
            <linearGradient id="grassGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8bd655" />
              <stop offset="100%" stopColor="#67b839" />
            </linearGradient>
            <linearGradient id="sandGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fee28a" />
              <stop offset="100%" stopColor="#eec35d" />
            </linearGradient>
            <linearGradient id="cliffGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a65d35" />
              <stop offset="100%" stopColor="#7a3e1c" />
            </linearGradient>

            <linearGradient id="desertGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f7ba4a" />
              <stop offset="100%" stopColor="#d9932b" />
            </linearGradient>
            <linearGradient id="desertCliff" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#965220" />
              <stop offset="100%" stopColor="#6b3711" />
            </linearGradient>

            <linearGradient id="castleSlate" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4f6a94" />
              <stop offset="100%" stopColor="#2c3e5e" />
            </linearGradient>
            <linearGradient id="castleRoof" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#253552" />
              <stop offset="100%" stopColor="#141e30" />
            </linearGradient>

            <linearGradient id="mountainSnow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#dbeafe" />
            </linearGradient>
            <linearGradient id="mountainRock" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#b24933" />
              <stop offset="100%" stopColor="#742b1c" />
            </linearGradient>

            <linearGradient id="volcanoPlateau" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4b5d78" />
              <stop offset="100%" stopColor="#2c384a" />
            </linearGradient>
            <linearGradient id="lavaStream" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff4500" />
              <stop offset="50%" stopColor="#ff7a00" />
              <stop offset="100%" stopColor="#ff2200" />
            </linearGradient>

            {/* Cloud Filter Shadow */}
            <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>

            {/* Water Wave Pattern */}
            <pattern id="waterRipples" width="120" height="70" patternUnits="userSpaceOnUse">
              <path d="M 15 20 Q 25 15, 35 20" stroke="#5cc5bf" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.6" />
              <path d="M 75 48 Q 85 43, 95 48" stroke="#5cc5bf" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.6" />
            </pattern>
          </defs>

          {/* ==============================================================
              LAYER 0: OCEAN BACKGROUND & RIPPLE TEXTURE
             ============================================================== */}
          <rect width="1200" height="950" fill="url(#oceanShine)" />
          <rect width="1200" height="950" fill="url(#waterRipples)" />

          {/* Decorative Sea Waves (Curved arcs like reference image) */}
          <g stroke="#5dc7c1" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.75">
            <path d="M 60 220 Q 80 212, 100 220" />
            <path d="M 230 110 Q 250 102, 270 110" />
            <path d="M 450 70 Q 470 62, 490 70" />
            <path d="M 720 90 Q 740 82, 760 90" />
            <path d="M 1120 180 Q 1140 172, 1160 180" />
            <path d="M 520 280 Q 540 272, 560 280" />
            <path d="M 680 430 Q 700 422, 720 430" />
            <path d="M 460 720 Q 480 712, 500 720" />
            <path d="M 620 860 Q 640 852, 660 860" />
            <path d="M 80 680 Q 100 672, 120 680" />
            <path d="M 1080 780 Q 1100 772, 1120 780" />
          </g>

          {/* ==============================================================
              LAYER 1: CONNECTING NAUTICAL PATHS (World 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7 -> Boss)
             ============================================================== */}
          <g stroke="#ffffff" strokeWidth="4" strokeDasharray="8 8" strokeLinecap="round" fill="none" opacity="0.65">
            {/* World 1 (310, 750) -> World 2 (800, 800) */}
            <path d="M 390 770 Q 580 840, 770 820" />
            {/* World 2 (910, 710) -> World 3 (1020, 560) */}
            <path d="M 910 710 Q 980 640, 1010 560" />
            {/* World 3 (970, 500) -> World 4 (690, 520) */}
            <path d="M 970 500 Q 820 490, 690 520" />
            {/* World 4 (620, 460) -> World 5 (780, 310) */}
            <path d="M 620 460 Q 700 370, 780 310" />
            {/* World 5 (720, 270) -> World 6 (260, 530) (Winding across center seas) */}
            <path d="M 720 270 Q 480 370, 260 530" />
            {/* World 6 (220, 480) -> World 7 (280, 360) */}
            <path d="M 220 480 Q 240 420, 280 360" />
            {/* World 7 (290, 240) -> Boss Spire (340, 150) */}
            <path d="M 290 240 Q 310 190, 340 150" />
          </g>

          {/* Navigation Buoys / Star Markers along the paths */}
          <g fill="#f59e0b" stroke="#ffffff" strokeWidth="2">
            <circle cx="580" cy="815" r="5" />
            <circle cx="950" cy="640" r="5" />
            <circle cx="830" cy="505" r="5" />
            <circle cx="700" cy="390" r="5" />
            <circle cx="490" cy="415" r="5" />
            <circle cx="245" cy="425" r="5" />
          </g>

          {/* ==============================================================
              LAYER 2: AMBIENT FANTASY CREATURES & SAILING SHIPS (Reference Art)
             ============================================================== */}

          {/* 1. Small Sailboat (Top-Left Sea) */}
          <g transform="translate(100, 70)">
            {/* Hull */}
            <path d="M 0 35 L 45 35 L 38 45 L 8 45 Z" fill="#8d5b34" />
            <path d="M 22 5 L 22 35" stroke="#ffffff" strokeWidth="2" />
            {/* White Sail */}
            <path d="M 22 8 L 42 30 L 22 30 Z" fill="#ffffff" />
            <path d="M 20 12 L 5 30 L 20 30 Z" fill="#e2e8f0" />
            {/* Flag */}
            <path d="M 22 5 L 30 7 L 22 10 Z" fill="#ef4444" />
          </g>

          {/* 2. Tiny Secret Skull Island (Mid-Left Atoll) */}
          <g transform="translate(90, 470)">
            <ellipse cx="60" cy="40" rx="55" ry="32" fill="#fad76d" stroke="#e0b848" strokeWidth="2" />
            {/* Palms */}
            <path d="M 45 35 Q 35 15, 25 8" stroke="#8d532a" strokeWidth="3" fill="none" />
            <circle cx="25" cy="8" r="10" fill="#4fa135" />
            <path d="M 80 38 Q 90 20, 100 12" stroke="#8d532a" strokeWidth="3" fill="none" />
            <circle cx="100" cy="12" r="11" fill="#4fa135" />
            {/* Pirate Skull Marker */}
            <circle cx="55" cy="42" r="6" fill="#ffffff" />
            <rect x="52" y="47" width="6" height="4" fill="#ffffff" />
            <circle cx="53" cy="42" r="1.5" fill="#1e293b" />
            <circle cx="57" cy="42" r="1.5" fill="#1e293b" />
          </g>

          {/* 3. Kraken / Giant Sea Monster (Bottom-Left Waters) */}
          <g transform="translate(110, 810)">
            {/* Squid Head */}
            <path d="M 40 70 C 25 70, 20 30, 45 25 C 70 30, 65 70, 50 70 Z" fill="#cf4a4a" />
            <ellipse cx="45" cy="30" rx="14" ry="16" fill="#cf4a4a" />
            <ellipse cx="45" cy="45" rx="8" ry="10" fill="#fad76d" />
            <ellipse cx="45" cy="45" rx="4" ry="5" fill="#1e293b" />
            {/* Tentacles */}
            <path d="M 25 65 Q 10 50, 8 30 Q 15 25, 20 40" stroke="#cf4a4a" strokeWidth="7" strokeLinecap="round" fill="none" />
            <path d="M 15 75 Q -5 65, -8 45 Q -2 40, 5 55" stroke="#cf4a4a" strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d="M 65 65 Q 80 50, 82 30 Q 75 25, 70 40" stroke="#cf4a4a" strokeWidth="7" strokeLinecap="round" fill="none" />
            <path d="M 75 75 Q 95 65, 98 45 Q 92 40, 85 55" stroke="#cf4a4a" strokeWidth="6" strokeLinecap="round" fill="none" />
            {/* Splash */}
            <path d="M 10 80 Q 45 70, 80 80" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>

          {/* 4. Three-Masted Pirate Galleon (Mid-Right Seas) */}
          <g transform="translate(930, 420)">
            {/* Water Ripple */}
            <ellipse cx="65" cy="55" rx="70" ry="12" fill="#2c898c" opacity="0.6" />
            {/* Wooden Hull */}
            <path d="M 10 42 L 120 42 C 110 58, 25 58, 15 48 Z" fill="#824622" stroke="#5c2e12" strokeWidth="2" />
            <path d="M 5 36 L 25 42 L 10 42 Z" fill="#693517" />
            {/* Masts */}
            <line x1="38" y1="12" x2="38" y2="42" stroke="#ffffff" strokeWidth="2.5" />
            <line x1="68" y1="5" x2="68" y2="42" stroke="#ffffff" strokeWidth="3" />
            <line x1="98" y1="12" x2="98" y2="42" stroke="#ffffff" strokeWidth="2.5" />
            {/* White Sails */}
            <path d="M 28 16 Q 38 20, 48 16 L 46 26 Q 38 30, 30 26 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <path d="M 26 28 Q 38 32, 50 28 L 48 38 Q 38 42, 28 38 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <path d="M 56 10 Q 68 14, 80 10 L 78 22 Q 68 26, 58 22 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <path d="M 54 24 Q 68 28, 82 24 L 80 38 Q 68 42, 56 38 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <path d="M 88 16 Q 98 20, 108 16 L 106 26 Q 98 30, 90 26 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <path d="M 86 28 Q 98 32, 110 28 L 108 38 Q 98 42, 88 38 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            {/* Flags */}
            <path d="M 68 5 L 78 8 L 68 11 Z" fill="#ef4444" />
          </g>

          {/* 5. Flying Eastern White Dragon in Sky (Top-Right) */}
          <g transform="translate(820, 60)" opacity="0.95">
            {/* Wavy Serpentine Body */}
            <path
              d="M 20 40 Q 60 15, 100 35 Q 140 55, 180 30 Q 210 10, 230 25"
              stroke="#ffffff"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            {/* Cyan Dorsal Mane */}
            <path
              d="M 25 36 Q 60 11, 100 31 Q 140 51, 180 26 Q 210 6, 230 21"
              stroke="#38bdf8"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            {/* Dragon Head */}
            <g transform="translate(20, 35)">
              <ellipse cx="0" cy="0" rx="14" ry="10" fill="#ffffff" />
              {/* Horns */}
              <path d="M 4 -6 L 14 -16 L 10 -6 Z" fill="#38bdf8" />
              <path d="M -2 -6 L 4 -18 L 2 -6 Z" fill="#38bdf8" />
              {/* Whiskers */}
              <path d="M -10 2 Q -22 8, -28 2" stroke="#38bdf8" strokeWidth="2" fill="none" />
              {/* Eye */}
              <circle cx="-4" cy="-2" r="2.5" fill="#0284c7" />
            </g>
            {/* Little Dragon Claws */}
            <path d="M 75 32 L 68 45 M 78 35 L 75 48" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
            <path d="M 155 35 L 148 48 M 158 38 L 155 51" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* 6. Floating Snowy Rock (Top-Center Islet) */}
          <g transform="translate(500, 50)">
            <ellipse cx="65" cy="45" rx="60" ry="30" fill="#ffffff" stroke="#c0d5e8" strokeWidth="2" />
            <ellipse cx="65" cy="50" rx="55" ry="24" fill="#a45233" />
            <polygon points="45,35 60,15 75,35" fill="#8e3d23" />
            <polygon points="53,24 60,15 67,24" fill="#ffffff" />
            <polygon points="70,40 82,22 94,40" fill="#8e3d23" />
            <polygon points="76,30 82,22 88,30" fill="#ffffff" />
            <circle cx="35" cy="38" r="8" fill="#2d6e40" />
          </g>

          {/* ==============================================================
              LAYER 3: THE 7 THEMED REALM ISLANDS
             ============================================================== */}

          {/* --------------------------------------------------------------
              ISLAND 1: PYTHON FOUNDATIONS (Bottom-Left)
              Windmill, tent camp, treasure chest, green tiered terraces, dock
             -------------------------------------------------------------- */}
          <g
            id="island-world-1"
            onClick={() => handleIslandClick(w1)}
            onMouseEnter={() => setHoveredWorldId(w1?.id || 'world-1')}
            onMouseLeave={() => setHoveredWorldId(null)}
            style={{ cursor: 'pointer', transition: 'transform 0.25s ease' }}
          >
            {/* Selection/Hover Halo */}
            {(selectedWorldId === w1?.id || hoveredWorldId === (w1?.id || 'world-1')) && (
              <ellipse cx="330" cy="790" rx="195" ry="120" fill="none" stroke="#10b981" strokeWidth="5" strokeDasharray="10 8" filter="url(#softGlow)" />
            )}

            {/* Sandy Beach Shore */}
            <ellipse cx="330" cy="800" rx="180" ry="110" fill="url(#sandGrad)" />
            <path d="M 160 810 C 180 710, 480 700, 500 800 C 490 900, 180 910, 160 810 Z" fill="url(#sandGrad)" />

            {/* Cliff Rim */}
            <path d="M 180 810 C 200 730, 460 720, 480 810 L 480 825 C 460 740, 200 750, 180 825 Z" fill="url(#cliffGrad)" />

            {/* Lush Green Plateau */}
            <path
              d="M 185 800 C 205 725, 330 710, 475 795 C 455 860, 360 880, 270 870 C 200 860, 175 830, 185 800 Z"
              fill="url(#grassGrad)"
              stroke="#4e9925"
              strokeWidth="2"
            />

            {/* Inner Canal / Winding River with Lilypads */}
            <path d="M 230 830 Q 330 780, 420 840 Q 330 860, 230 830 Z" fill="#2d8787" opacity="0.8" />
            <ellipse cx="300" cy="815" rx="7" ry="4" fill="#a3e635" />
            <ellipse cx="350" cy="830" rx="9" ry="5" fill="#a3e635" />
            <circle cx="352" cy="829" r="2" fill="#ec4899" />

            {/* Palm Trees */}
            <g transform="translate(430, 755)">
              <path d="M 0 35 Q 15 15, 8 0" stroke="#8d532a" strokeWidth="4" strokeLinecap="round" fill="none" />
              <circle cx="8" cy="0" r="14" fill="#4fa135" />
              <circle cx="16" cy="4" r="11" fill="#67b839" />
            </g>
            <g transform="translate(195, 760)">
              <path d="M 0 30 Q -10 10, -5 0" stroke="#8d532a" strokeWidth="4" strokeLinecap="round" fill="none" />
              <circle cx="-5" cy="0" r="13" fill="#4fa135" />
              <circle cx="-12" cy="4" r="10" fill="#67b839" />
            </g>

            {/* Wooden Windmill */}
            <g transform="translate(290, 685)">
              {/* Wooden Base */}
              <polygon points="12,55 28,55 24,18 16,18" fill="#8d5b34" stroke="#5c381c" strokeWidth="1.5" />
              {/* Roof Cone */}
              <polygon points="14,18 26,18 20,8" fill="#ef4444" />
              {/* Spinning Blades */}
              <g transform="translate(20, 18)">
                <line x1="-22" y1="-22" x2="22" y2="22" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                <line x1="-22" y1="22" x2="22" y2="-22" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                <rect x="-18" y="-20" width="8" height="12" fill="#f8fafc" stroke="#94a3b8" strokeWidth="0.5" />
                <rect x="10" y="8" width="8" height="12" fill="#f8fafc" stroke="#94a3b8" strokeWidth="0.5" />
                <rect x="-20" y="10" width="12" height="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="0.5" />
                <rect x="8" y="-18" width="12" height="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="0.5" />
                <circle cx="0" cy="0" r="3" fill="#f59e0b" />
              </g>
            </g>

            {/* Adventurer Camp Tent (Red tent from image) */}
            <g transform="translate(400, 810)">
              <polygon points="0,20 18,-2 36,20" fill="#dc2626" />
              <polygon points="12,20 18,3 24,20" fill="#450a0a" />
              <line x1="-3" y1="20" x2="39" y2="20" stroke="#78350f" strokeWidth="2" />
              {/* Welcome Flag */}
              <line x1="42" y1="20" x2="42" y2="-4" stroke="#e2e8f0" strokeWidth="1.5" />
              <polygon points="42,-4 54,0 42,4" fill="#10b981" />
            </g>

            {/* Golden Treasure Chest */}
            <g transform="translate(240, 840)">
              <rect x="0" y="6" width="22" height="14" rx="2" fill="#d97706" stroke="#78350f" strokeWidth="1.5" />
              <path d="M 0 6 Q 11 0, 22 6 Z" fill="#f59e0b" stroke="#78350f" strokeWidth="1.5" />
              <rect x="9" y="8" width="4" height="5" fill="#fef08a" stroke="#78350f" strokeWidth="1" />
            </g>

            {/* Wooden Pier / Dock extending into water */}
            <g transform="translate(320, 880)">
              <rect x="0" y="0" width="24" height="28" fill="#92400e" stroke="#451a03" strokeWidth="1.5" rx="2" />
              <line x1="0" y1="7" x2="24" y2="7" stroke="#451a03" strokeWidth="1" />
              <line x1="0" y1="14" x2="24" y2="14" stroke="#451a03" strokeWidth="1" />
              <line x1="0" y1="21" x2="24" y2="21" stroke="#451a03" strokeWidth="1" />
            </g>

            {/* Floating World 1 Label Banner */}
            <g transform="translate(240, 645)">
              <rect x="0" y="0" width="180" height="34" rx="17" fill="rgba(15, 23, 42, 0.88)" stroke="#10b981" strokeWidth="2" filter="url(#softGlow)" />
              <circle cx="20" cy="17" r="10" fill="#10b981" />
              <text x="20" y="21" fill="#ffffff" fontSize="12" fontWeight="800" textAnchor="middle">1</text>
              <text x="40" y="16" fill="#10b981" fontSize="10" fontWeight="700" letterSpacing="0.5">WORLD 1</text>
              <text x="40" y="27" fill="#ffffff" fontSize="11" fontWeight="700">Python Foundations</text>
              {w1?.is_completed && <circle cx="162" cy="17" r="6" fill="#10b981" />}
            </g>
          </g>

          {/* --------------------------------------------------------------
              ISLAND 2: VARIABLES & DATA VAULT (Bottom-Right)
              Step Pyramid, desert huts, cacti, golden sand paths, dock
             -------------------------------------------------------------- */}
          <g
            id="island-world-2"
            onClick={() => handleIslandClick(w2)}
            onMouseEnter={() => setHoveredWorldId(w2?.id || 'world-2')}
            onMouseLeave={() => setHoveredWorldId(null)}
            style={{ cursor: 'pointer', transition: 'transform 0.25s ease' }}
          >
            {/* Selection Halo */}
            {(selectedWorldId === w2?.id || hoveredWorldId === (w2?.id || 'world-2')) && (
              <ellipse cx="880" cy="780" rx="190" ry="120" fill="none" stroke="#f59e0b" strokeWidth="5" strokeDasharray="10 8" filter="url(#softGlow)" />
            )}

            {/* Island Shore & Desert Base */}
            <path
              d="M 680 790 C 700 660, 1000 640, 1060 760 C 1090 860, 990 920, 850 930 C 720 930, 660 880, 680 790 Z"
              fill="url(#desertGrad)"
              stroke="#c27d19"
              strokeWidth="2"
            />
            {/* Desert Cliff Wall */}
            <path d="M 680 810 C 720 890, 860 940, 1050 810 L 1050 830 C 860 960, 720 910, 680 830 Z" fill="url(#desertCliff)" />

            {/* Sand Path Maze / Steps */}
            <path d="M 720 820 L 780 820 L 800 860 L 880 860 L 900 820 L 980 820" stroke="#fef3c7" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.6" />

            {/* Ancient Stepped Sandstone Pyramid */}
            <g transform="translate(800, 710)">
              {/* Tier 1 */}
              <polygon points="0,50 140,50 120,32 20,32" fill="#c67d26" stroke="#87470f" strokeWidth="1" />
              {/* Tier 2 */}
              <polygon points="20,32 120,32 105,16 35,16" fill="#d98b2c" stroke="#87470f" strokeWidth="1" />
              {/* Tier 3 (Top) */}
              <polygon points="35,16 105,16 92,2 48,2" fill="#f5a338" stroke="#87470f" strokeWidth="1" />
              {/* Center Staircase */}
              <polygon points="58,50 82,50 78,2 62,2" fill="#e5932e" stroke="#87470f" strokeWidth="1" />
              {/* Pyramid Vault Portal (Glowing blue data core) */}
              <rect x="64" y="24" width="12" height="16" rx="2" fill="#0284c7" />
              <circle cx="70" cy="32" r="3" fill="#38bdf8" />
            </g>

            {/* Friendly Desert Fox / Mascot Resting on Pyramid Steps */}
            <g transform="translate(810, 695)">
              <ellipse cx="20" cy="12" rx="14" ry="7" fill="#ea580c" />
              <polygon points="28,12 36,4 34,16" fill="#ea580c" />
              <polygon points="32,7 35,5 34,10" fill="#ffffff" />
              <ellipse cx="10" cy="14" rx="8" ry="4" fill="#ffffff" />
              <circle cx="31" cy="9" r="1.5" fill="#1e293b" />
            </g>

            {/* Adobe Desert Huts with Domes */}
            <g transform="translate(740, 690)">
              <rect x="0" y="10" width="28" height="18" rx="2" fill="#b45309" stroke="#78350f" strokeWidth="1" />
              <path d="M 0 10 Q 14 -2, 28 10 Z" fill="#92400e" />
              <rect x="9" y="15" width="8" height="13" fill="#451a03" />
            </g>
            <g transform="translate(930, 660)">
              <rect x="0" y="8" width="24" height="16" rx="2" fill="#b45309" stroke="#78350f" strokeWidth="1" />
              <path d="M 0 8 Q 12 -2, 24 8 Z" fill="#92400e" />
              <rect x="8" y="13" width="7" height="11" fill="#451a03" />
            </g>

            {/* Saguaro Cacti */}
            <g transform="translate(710, 770)">
              <path d="M 8 28 L 8 4" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
              <path d="M 3 14 L 8 14" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
              <path d="M 3 14 L 3 8" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
              <path d="M 8 18 L 13 18" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
              <path d="M 13 18 L 13 11" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
            </g>
            <g transform="translate(970, 790)">
              <path d="M 8 26 L 8 4" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
              <path d="M 3 14 L 8 14 M 3 14 L 3 9" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
            </g>

            {/* Wooden Dock leading down */}
            <g transform="translate(820, 915)">
              <rect x="0" y="0" width="22" height="30" fill="#92400e" stroke="#451a03" strokeWidth="1.5" rx="2" />
              <line x1="0" y1="8" x2="22" y2="8" stroke="#451a03" strokeWidth="1" />
              <line x1="0" y1="16" x2="22" y2="16" stroke="#451a03" strokeWidth="1" />
              <line x1="0" y1="24" x2="22" y2="24" stroke="#451a03" strokeWidth="1" />
            </g>

            {/* Floating World 2 Label Banner */}
            <g transform="translate(790, 625)">
              <rect x="0" y="0" width="180" height="34" rx="17" fill="rgba(15, 23, 42, 0.88)" stroke="#f59e0b" strokeWidth="2" filter="url(#softGlow)" />
              <circle cx="20" cy="17" r="10" fill="#f59e0b" />
              <text x="20" y="21" fill="#ffffff" fontSize="12" fontWeight="800" textAnchor="middle">2</text>
              <text x="40" y="16" fill="#f59e0b" fontSize="10" fontWeight="700" letterSpacing="0.5">WORLD 2</text>
              <text x="40" y="27" fill="#ffffff" fontSize="11" fontWeight="700">Variables & Data</text>
              {w2?.is_completed ? (
                <circle cx="162" cy="17" r="6" fill="#10b981" />
              ) : !w2?.is_unlocked ? (
                <text x="162" y="21" fill="#94a3b8" fontSize="11" textAnchor="middle">🔒</text>
              ) : null}
            </g>
          </g>

          {/* --------------------------------------------------------------
              ISLAND 3: OPERATOR ARENA (Mid-Right)
              Electric pillars, battle amphitheater, lightning banners
             -------------------------------------------------------------- */}
          <g
            id="island-world-3"
            onClick={() => handleIslandClick(w3)}
            onMouseEnter={() => setHoveredWorldId(w3?.id || 'world-3')}
            onMouseLeave={() => setHoveredWorldId(null)}
            style={{ cursor: 'pointer', transition: 'transform 0.25s ease' }}
          >
            {/* Selection Halo */}
            {(selectedWorldId === w3?.id || hoveredWorldId === (w3?.id || 'world-3')) && (
              <ellipse cx="1040" cy="530" rx="130" ry="85" fill="none" stroke="#eab308" strokeWidth="5" strokeDasharray="10 8" filter="url(#softGlow)" />
            )}

            {/* Island Base */}
            <ellipse cx="1040" cy="540" rx="115" ry="75" fill="#ca8a04" />
            <path d="M 940 550 C 960 480, 1120 480, 1140 550 C 1130 610, 950 610, 940 550 Z" fill="#65a30d" />

            {/* Stone Colosseum Amphitheater */}
            <ellipse cx="1040" cy="535" rx="70" ry="40" fill="#475569" stroke="#334155" strokeWidth="2" />
            <ellipse cx="1040" cy="535" rx="55" ry="30" fill="#1e293b" />
            {/* Arena Battle Ring */}
            <ellipse cx="1040" cy="535" rx="35" ry="18" fill="#eab308" opacity="0.3" stroke="#eab308" strokeWidth="1.5" />

            {/* Pulsing Electric Runes / Pillars */}
            <g transform="translate(1005, 500)">
              <rect x="0" y="0" width="8" height="24" rx="2" fill="#94a3b8" stroke="#334155" strokeWidth="1" />
              <circle cx="4" cy="-4" r="5" fill="#facc15" filter="url(#softGlow)" />
            </g>
            <g transform="translate(1065, 500)">
              <rect x="0" y="0" width="8" height="24" rx="2" fill="#94a3b8" stroke="#334155" strokeWidth="1" />
              <circle cx="4" cy="-4" r="5" fill="#facc15" filter="url(#softGlow)" />
            </g>
            <g transform="translate(1035, 545)">
              <rect x="0" y="0" width="8" height="20" rx="2" fill="#94a3b8" stroke="#334155" strokeWidth="1" />
              <circle cx="4" cy="-3" r="4" fill="#facc15" filter="url(#softGlow)" />
            </g>

            {/* Electric Lightning Bolts */}
            <path d="M 1038 520 L 1045 528 L 1040 532 L 1048 544" stroke="#fef08a" strokeWidth="2" fill="none" strokeLinecap="round" />

            {/* Floating World 3 Label Banner */}
            <g transform="translate(950, 435)">
              <rect x="0" y="0" width="170" height="34" rx="17" fill="rgba(15, 23, 42, 0.88)" stroke="#eab308" strokeWidth="2" filter="url(#softGlow)" />
              <circle cx="20" cy="17" r="10" fill="#eab308" />
              <text x="20" y="21" fill="#ffffff" fontSize="12" fontWeight="800" textAnchor="middle">3</text>
              <text x="38" y="16" fill="#eab308" fontSize="10" fontWeight="700" letterSpacing="0.5">WORLD 3</text>
              <text x="38" y="27" fill="#ffffff" fontSize="11" fontWeight="700">Operator Arena</text>
              {w3?.is_completed ? (
                <circle cx="152" cy="17" r="6" fill="#10b981" />
              ) : !w3?.is_unlocked ? (
                <text x="152" y="21" fill="#94a3b8" fontSize="11" textAnchor="middle">🔒</text>
              ) : null}
            </g>
          </g>

          {/* --------------------------------------------------------------
              ISLAND 4: DECISION DUNGEON / CASTLE OF BRANCHING (Center)
              Grand Blue Fantasy Castle, Turrets, Branching Drawbridges
             -------------------------------------------------------------- */}
          <g
            id="island-world-4"
            onClick={() => handleIslandClick(w4)}
            onMouseEnter={() => setHoveredWorldId(w4?.id || 'world-4')}
            onMouseLeave={() => setHoveredWorldId(null)}
            style={{ cursor: 'pointer', transition: 'transform 0.25s ease' }}
          >
            {/* Selection Halo */}
            {(selectedWorldId === w4?.id || hoveredWorldId === (w4?.id || 'world-4')) && (
              <ellipse cx="580" cy="550" rx="160" ry="105" fill="none" stroke="#8b5cf6" strokeWidth="5" strokeDasharray="10 8" filter="url(#softGlow)" />
            )}

            {/* Rock Base & Greenery */}
            <path
              d="M 440 560 C 460 480, 700 480, 720 560 C 710 630, 450 630, 440 560 Z"
              fill="#9e5631"
              stroke="#6b3416"
              strokeWidth="2"
            />
            <ellipse cx="580" cy="570" rx="130" ry="45" fill="#4d992f" />

            {/* Branching Stone Bridges (If/Else Visual representation) */}
            {/* Bridge 1 (Left branch) */}
            <path d="M 520 575 L 430 610 L 440 622 L 530 585 Z" fill="#64748b" stroke="#334155" strokeWidth="1" />
            {/* Bridge 2 (Right branch) */}
            <path d="M 640 575 L 730 610 L 720 622 L 630 585 Z" fill="#64748b" stroke="#334155" strokeWidth="1" />

            {/* Majestic Fantasy Castle (Reference Image Architecture) */}
            <g transform="translate(500, 390)">
              {/* Central Citadel Keep */}
              <rect x="50" y="70" width="60" height="70" fill="url(#castleSlate)" stroke="#1e293b" strokeWidth="1.5" />
              <polygon points="45,70 115,70 80,30" fill="url(#castleRoof)" />

              {/* High Spire with Flag */}
              <rect x="72" y="10" width="16" height="35" fill="url(#castleSlate)" />
              <polygon points="68,15 92,15 80,-15" fill="#1e293b" />
              <line x1="80" y1="-15" x2="80" y2="-25" stroke="#ffffff" strokeWidth="1.5" />
              <polygon points="80,-25 94,-20 80,-15" fill="#8b5cf6" />

              {/* Left Main Turret */}
              <rect x="25" y="85" width="30" height="55" fill="url(#castleSlate)" stroke="#1e293b" strokeWidth="1" />
              <polygon points="20,85 60,85 40,45" fill="url(#castleRoof)" />
              <polygon points="38,45 42,45 40,32" fill="#1e293b" />

              {/* Right Main Turret */}
              <rect x="105" y="85" width="30" height="55" fill="url(#castleSlate)" stroke="#1e293b" strokeWidth="1" />
              <polygon points="100,85 140,85 120,45" fill="url(#castleRoof)" />
              <polygon points="118,45 122,45 120,32" fill="#1e293b" />

              {/* Smaller Outer Towers */}
              <rect x="8" y="105" width="20" height="40" fill="#2c3e5e" />
              <polygon points="5,105 31,105 18,75" fill="#141e30" />
              <rect x="132" y="105" width="20" height="40" fill="#2c3e5e" />
              <polygon points="129,105 155,105 142,75" fill="#141e30" />

              {/* Castle Main Arch Gateway */}
              <path d="M 70 140 L 70 120 C 70 110, 90 110, 90 120 L 90 140 Z" fill="#0f172a" />
              <circle cx="80" cy="115" r="3" fill="#fbbf24" />

              {/* Windows with amber glow */}
              <rect x="68" y="85" width="6" height="10" rx="3" fill="#fde047" />
              <rect x="86" y="85" width="6" height="10" rx="3" fill="#fde047" />
            </g>

            {/* Castle Garden Trees */}
            <circle cx="490" cy="550" r="14" fill="#2d6e40" />
            <circle cx="670" cy="550" r="15" fill="#2d6e40" />

            {/* Floating World 4 Label Banner */}
            <g transform="translate(490, 340)">
              <rect x="0" y="0" width="180" height="34" rx="17" fill="rgba(15, 23, 42, 0.88)" stroke="#8b5cf6" strokeWidth="2" filter="url(#softGlow)" />
              <circle cx="20" cy="17" r="10" fill="#8b5cf6" />
              <text x="20" y="21" fill="#ffffff" fontSize="12" fontWeight="800" textAnchor="middle">4</text>
              <text x="40" y="16" fill="#8b5cf6" fontSize="10" fontWeight="700" letterSpacing="0.5">WORLD 4</text>
              <text x="40" y="27" fill="#ffffff" fontSize="11" fontWeight="700">Decision Dungeon</text>
              {w4?.is_completed ? (
                <circle cx="162" cy="17" r="6" fill="#10b981" />
              ) : !w4?.is_unlocked ? (
                <text x="162" y="21" fill="#94a3b8" fontSize="11" textAnchor="middle">🔒</text>
              ) : null}
            </g>
          </g>

          {/* --------------------------------------------------------------
              ISLAND 5: LOOP MOUNTAINS (Top-Right)
              Snow peaks, looping switchback trails, log cabins, waterfall, dock
             -------------------------------------------------------------- */}
          <g
            id="island-world-5"
            onClick={() => handleIslandClick(w5)}
            onMouseEnter={() => setHoveredWorldId(w5?.id || 'world-5')}
            onMouseLeave={() => setHoveredWorldId(null)}
            style={{ cursor: 'pointer', transition: 'transform 0.25s ease' }}
          >
            {/* Selection Halo */}
            {(selectedWorldId === w5?.id || hoveredWorldId === (w5?.id || 'world-5')) && (
              <ellipse cx="850" cy="270" rx="190" ry="140" fill="none" stroke="#ec4899" strokeWidth="5" strokeDasharray="10 8" filter="url(#softGlow)" />
            )}

            {/* Mountain Plateau Base */}
            <path
              d="M 680 280 C 700 130, 990 120, 1050 260 C 1070 380, 960 420, 830 430 C 720 420, 660 380, 680 280 Z"
              fill="url(#grassGrad)"
              stroke="#438a22"
              strokeWidth="2"
            />
            {/* Cliff Rim */}
            <path d="M 680 300 C 720 400, 850 435, 1045 350 L 1045 370 C 850 460, 720 420, 680 320 Z" fill="url(#cliffGrad)" />

            {/* Alpine Snow Layer */}
            <path d="M 700 240 C 740 180, 960 170, 1010 240 C 960 270, 740 280, 700 240 Z" fill="#ffffff" opacity="0.9" />

            {/* Multi-Peaked Alpine Sharp Mountains (Reddish brown rock with snow caps) */}
            {/* Peak 1 (High Center) */}
            <polygon points="760,250 860,70 960,250" fill="url(#mountainRock)" stroke="#5c1d12" strokeWidth="1.5" />
            <polygon points="830,124 860,70 890,124 875,134 860,120 845,134" fill="url(#mountainSnow)" />

            {/* Peak 2 (Left) */}
            <polygon points="700,260 760,140 820,260" fill="url(#mountainRock)" stroke="#5c1d12" strokeWidth="1" />
            <polygon points="742,176 760,140 778,176 770,184 760,175 750,184" fill="url(#mountainSnow)" />

            {/* Peak 3 (Right) */}
            <polygon points="910,260 970,150 1030,260" fill="url(#mountainRock)" stroke="#5c1d12" strokeWidth="1" />
            <polygon points="952,183 970,150 988,183 980,192 970,182 960,192" fill="url(#mountainSnow)" />

            {/* Looping Switchback Mountain Trail (Visual Loop representing for/while loops) */}
            <path
              d="M 740 370 Q 820 370, 890 350 Q 820 320, 750 320 Q 820 290, 880 290"
              stroke="#fcd34d"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />

            {/* Pine Trees / Evergreen Forest */}
            <g transform="translate(730, 270)">
              <polygon points="10,0 0,22 20,22" fill="#1b4d29" />
              <polygon points="10,-8 2,10 18,10" fill="#2d6e40" />
            </g>
            <g transform="translate(950, 280)">
              <polygon points="10,0 0,22 20,22" fill="#1b4d29" />
              <polygon points="10,-8 2,10 18,10" fill="#2d6e40" />
            </g>
            <g transform="translate(790, 370)">
              <polygon points="10,0 0,22 20,22" fill="#1b4d29" />
            </g>

            {/* Cozy Alpine Wooden Log Cabins */}
            <g transform="translate(730, 310)">
              <rect x="0" y="8" width="30" height="20" fill="#78350f" stroke="#451a03" strokeWidth="1.5" />
              <polygon points="-4,8 34,8 15,-4" fill="#b91c1c" />
              <polygon points="5,-4 25,-4 15,-10" fill="#ffffff" />
              <rect x="10" y="16" width="8" height="12" fill="#451a03" />
              <rect x="22" y="12" width="5" height="6" fill="#fef08a" />
            </g>
            <g transform="translate(850, 290)">
              <rect x="0" y="8" width="32" height="22" fill="#78350f" stroke="#451a03" strokeWidth="1.5" />
              <polygon points="-4,8 36,8 16,-6" fill="#b91c1c" />
              <polygon points="5,-6 27,-6 16,-12" fill="#ffffff" />
              <rect x="11" y="18" width="9" height="12" fill="#451a03" />
            </g>

            {/* Clear Alpine Waterfall Cascading Down to Pier */}
            <path d="M 800 375 L 800 450 L 814 450 L 814 375 Z" fill="#38bdf8" opacity="0.85" />
            <ellipse cx="807" cy="450" rx="12" ry="5" fill="#ffffff" opacity="0.8" />

            {/* Pier */}
            <rect x="830" y="440" width="30" height="14" rx="2" fill="#92400e" stroke="#451a03" strokeWidth="1" />

            {/* Floating World 5 Label Banner */}
            <g transform="translate(760, 50)">
              <rect x="0" y="0" width="180" height="34" rx="17" fill="rgba(15, 23, 42, 0.88)" stroke="#ec4899" strokeWidth="2" filter="url(#softGlow)" />
              <circle cx="20" cy="17" r="10" fill="#ec4899" />
              <text x="20" y="21" fill="#ffffff" fontSize="12" fontWeight="800" textAnchor="middle">5</text>
              <text x="40" y="16" fill="#ec4899" fontSize="10" fontWeight="700" letterSpacing="0.5">WORLD 5</text>
              <text x="40" y="27" fill="#ffffff" fontSize="11" fontWeight="700">Loop Mountains</text>
              {w5?.is_completed ? (
                <circle cx="162" cy="17" r="6" fill="#10b981" />
              ) : !w5?.is_unlocked ? (
                <text x="162" y="21" fill="#94a3b8" fontSize="11" textAnchor="middle">🔒</text>
              ) : null}
            </g>
          </g>

          {/* --------------------------------------------------------------
              ISLAND 6: COLLECTION CITY (Mid-Left)
              Citadel of lists & dictionaries, trading harbor, storehouse towers
             -------------------------------------------------------------- */}
          <g
            id="island-world-6"
            onClick={() => handleIslandClick(w6)}
            onMouseEnter={() => setHoveredWorldId(w6?.id || 'world-6')}
            onMouseLeave={() => setHoveredWorldId(null)}
            style={{ cursor: 'pointer', transition: 'transform 0.25s ease' }}
          >
            {/* Selection Halo */}
            {(selectedWorldId === w6?.id || hoveredWorldId === (w6?.id || 'world-6')) && (
              <ellipse cx="190" cy="540" rx="125" ry="85" fill="none" stroke="#06b6d4" strokeWidth="5" strokeDasharray="10 8" filter="url(#softGlow)" />
            )}

            {/* Citadel Stone Island */}
            <ellipse cx="190" cy="550" rx="110" ry="70" fill="#0891b2" />
            <ellipse cx="190" cy="545" rx="100" ry="60" fill="#334155" stroke="#1e293b" strokeWidth="2" />

            {/* Harbor Docks / Warehouses (Representing structured collections: Lists & Dicts) */}
            <g transform="translate(130, 500)">
              {/* Warehouse 1 */}
              <rect x="0" y="15" width="30" height="25" fill="#475569" stroke="#1e293b" strokeWidth="1" />
              <polygon points="-2,15 32,15 15,2" fill="#0284c7" />
              {/* Stacked Inventory Crates */}
              <rect x="36" y="22" width="14" height="14" fill="#d97706" stroke="#78350f" strokeWidth="1" />
              <rect x="39" y="10" width="12" height="12" fill="#f59e0b" stroke="#78350f" strokeWidth="1" />
              <rect x="54" y="22" width="14" height="14" fill="#b45309" stroke="#78350f" strokeWidth="1" />
              {/* Citadel Watchtower */}
              <rect x="80" y="0" width="26" height="40" fill="#1e293b" stroke="#0f172a" strokeWidth="1.5" />
              <polygon points="76,0 110,0 93,-15" fill="#06b6d4" />
              {/* Crane */}
              <line x1="20" y1="20" x2="-10" y2="40" stroke="#f59e0b" strokeWidth="3" />
            </g>

            {/* Floating World 6 Label Banner */}
            <g transform="translate(100, 450)">
              <rect x="0" y="0" width="170" height="34" rx="17" fill="rgba(15, 23, 42, 0.88)" stroke="#06b6d4" strokeWidth="2" filter="url(#softGlow)" />
              <circle cx="20" cy="17" r="10" fill="#06b6d4" />
              <text x="20" y="21" fill="#ffffff" fontSize="12" fontWeight="800" textAnchor="middle">6</text>
              <text x="38" y="16" fill="#06b6d4" fontSize="10" fontWeight="700" letterSpacing="0.5">WORLD 6</text>
              <text x="38" y="27" fill="#ffffff" fontSize="11" fontWeight="700">Collection City</text>
              {w6?.is_completed ? (
                <circle cx="152" cy="17" r="6" fill="#10b981" />
              ) : !w6?.is_unlocked ? (
                <text x="152" y="21" fill="#94a3b8" fontSize="11" textAnchor="middle">🔒</text>
              ) : null}
            </g>
          </g>

          {/* --------------------------------------------------------------
              ISLAND 7: FUNCTION FACTORY & VOLCANO FORGE (Top-Left)
              Lava conduit labyrinth, volcanic chimneys, dark slate fortress
             -------------------------------------------------------------- */}
          <g
            id="island-world-7"
            onClick={() => handleIslandClick(w7)}
            onMouseEnter={() => setHoveredWorldId(w7?.id || 'world-7')}
            onMouseLeave={() => setHoveredWorldId(null)}
            style={{ cursor: 'pointer', transition: 'transform 0.25s ease' }}
          >
            {/* Selection Halo */}
            {(selectedWorldId === w7?.id || hoveredWorldId === (w7?.id || 'world-7')) && (
              <ellipse cx="290" cy="280" rx="190" ry="140" fill="none" stroke="#6366f1" strokeWidth="5" strokeDasharray="10 8" filter="url(#softGlow)" />
            )}

            {/* Dark Slate Volcanic Island Base (Reference image jagged fortress) */}
            <path
              d="M 120 280 C 140 130, 420 120, 480 250 C 510 380, 400 440, 270 440 C 160 430, 100 380, 120 280 Z"
              fill="url(#volcanoPlateau)"
              stroke="#1b2432"
              strokeWidth="3"
            />
            {/* Jagged Fortress Outcroppings */}
            <path
              d="M 130 310 L 170 330 L 190 390 L 250 420 L 320 420 L 380 390 L 440 370 L 450 310"
              stroke="#1e293b"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
            />

            {/* Molten Lava Labyrinth Conduits (Glowing orange/red conduits like reference image) */}
            <path
              d="M 200 370 L 200 300 L 260 300 L 260 250 L 340 250 L 340 310 L 390 310 L 390 360 L 390 420"
              stroke="url(#lavaStream)"
              strokeWidth="12"
              strokeLinecap="square"
              fill="none"
              filter="url(#softGlow)"
            />
            <path
              d="M 230 250 L 180 250 L 180 200 L 250 200"
              stroke="url(#lavaStream)"
              strokeWidth="8"
              strokeLinecap="square"
              fill="none"
              filter="url(#softGlow)"
            />

            {/* Volcanic Chimneys & Industrial Forge Smokestacks */}
            <g transform="translate(370, 180)">
              <polygon points="5,50 35,50 30,15 10,15" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
              <ellipse cx="20" cy="15" rx="10" ry="4" fill="#ea580c" />
              {/* Lava pool in caldera */}
              <circle cx="20" cy="15" r="5" fill="#facc15" />
            </g>

            {/* Factory Machine Gears / Flags */}
            <g transform="translate(150, 240)">
              <rect x="0" y="0" width="4" height="28" fill="#e2e8f0" />
              <polygon points="4,0 20,6 4,12" fill="#6366f1" />
            </g>
            <g transform="translate(320, 320)">
              <rect x="0" y="0" width="4" height="24" fill="#e2e8f0" />
              <polygon points="4,0 18,5 4,10" fill="#ffffff" />
            </g>

            {/* Floating World 7 Label Banner */}
            <g transform="translate(190, 445)">
              <rect x="0" y="0" width="180" height="34" rx="17" fill="rgba(15, 23, 42, 0.88)" stroke="#6366f1" strokeWidth="2" filter="url(#softGlow)" />
              <circle cx="20" cy="17" r="10" fill="#6366f1" />
              <text x="20" y="21" fill="#ffffff" fontSize="12" fontWeight="800" textAnchor="middle">7</text>
              <text x="40" y="16" fill="#6366f1" fontSize="10" fontWeight="700" letterSpacing="0.5">WORLD 7</text>
              <text x="40" y="27" fill="#ffffff" fontSize="11" fontWeight="700">Function Factory</text>
              {w7?.is_completed ? (
                <circle cx="162" cy="17" r="6" fill="#10b981" />
              ) : !w7?.is_unlocked ? (
                <text x="162" y="21" fill="#94a3b8" fontSize="11" textAnchor="middle">🔒</text>
              ) : null}
            </g>
          </g>

          {/* --------------------------------------------------------------
              GRAND FINALE: PYTHOS THE DRAGON (Boss Spire at Top-Left)
              Perched on high volcanic crag guarding the final gate
             -------------------------------------------------------------- */}
          <g
            id="boss-spire"
            onClick={() => setShowBossModal(true)}
            style={{ cursor: 'pointer', transition: 'transform 0.25s ease' }}
          >
            {/* Volcanic Crag Spire */}
            <polygon points="260,160 330,80 400,160" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
            <polygon points="290,140 330,80 370,140" fill="#0f172a" />

            {/* The Dragon: Pythos the Synthesizer (Reference Art Dragon) */}
            <g transform="translate(270, 40)">
              {/* Dragon Tail Wrapping Around Crag */}
              <path
                d="M 60 70 Q 20 80, 0 110 Q 30 115, 50 85"
                stroke="#1e293b"
                strokeWidth="12"
                strokeLinecap="round"
                fill="none"
              />
              <path d="M 0 110 L -6 100 L -4 116 Z" fill="#f97316" />

              {/* Dragon Wings */}
              <polygon points="40,40 10,10 35,25 30,-5 55,20" fill="#312e81" stroke="#4f46e5" strokeWidth="1.5" />
              <polygon points="70,40 100,10 75,25 80,-5 55,20" fill="#1e1b4b" stroke="#4338ca" strokeWidth="1.5" />

              {/* Dragon Muscular Body & Neck */}
              <ellipse cx="55" cy="45" rx="16" ry="12" fill="#1e293b" />
              <path d="M 50 45 Q 45 25, 58 12" stroke="#1e293b" strokeWidth="12" strokeLinecap="round" fill="none" />

              {/* Dragon Head with Fiery Horns */}
              <ellipse cx="62" cy="10" rx="10" ry="7" fill="#1e293b" />
              <polygon points="65,8 82,-4 70,6" fill="#f97316" />
              <polygon points="60,6 74,-8 64,4" fill="#fbbf24" />

              {/* Glowing Dragon Eye */}
              <circle cx="65" cy="9" r="2" fill="#fbbf24" filter="url(#softGlow)" />

              {/* Embers / Flame Breath */}
              <circle cx="75" cy="18" r="3" fill="#f97316" filter="url(#softGlow)" />
              <circle cx="82" cy="22" r="2" fill="#ef4444" />
            </g>

            {/* Boss Banner */}
            <g transform="translate(230, 20)">
              <rect
                x="0"
                y="0"
                width="200"
                height="32"
                rx="16"
                fill={allWorldsCompleted ? 'rgba(236, 72, 153, 0.95)' : 'rgba(15, 23, 42, 0.92)'}
                stroke={allWorldsCompleted ? '#f472b6' : '#64748b'}
                strokeWidth="2"
                filter="url(#softGlow)"
              />
              <text x="30" y="20" fill="#ffffff" fontSize="12" fontWeight="800" textAnchor="middle">🐉</text>
              <text x="48" y="20" fill="#ffffff" fontSize="11" fontWeight="800">
                {allWorldsCompleted ? 'BOSS READY: PYTHOS' : 'FINAL BOSS: PYTHOS'}
              </text>
              {allWorldsCompleted ? (
                <circle cx="182" cy="16" r="6" fill="#10b981" />
              ) : (
                <text x="182" y="20" fill="#94a3b8" fontSize="10" textAnchor="middle">🔒</text>
              )}
            </g>
          </g>

          {/* ==============================================================
              LAYER 4: PLAYER CURRENT POSITION AVATAR PIN
             ============================================================== */}
          {(() => {
            // Determine avatar coordinate based on activeWorldNumber
            const coords: Record<number, [number, number]> = {
              1: [330, 740],
              2: [870, 740],
              3: [1040, 480],
              4: [580, 480],
              5: [850, 220],
              6: [190, 490],
              7: [290, 230],
              8: [330, 110], // Boss
            };

            const [px, py] = coords[activeWorldNumber] || coords[1];

            return (
              <g transform={`translate(${px}, ${py - 40})`} filter="url(#softGlow)">
                {/* Pulsing Target Ring */}
                <circle cx="0" cy="40" r="14" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.8">
                  <animate attributeName="r" values="8;24;8" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.9;0.2;0.9" dur="2s" repeatCount="indefinite" />
                </circle>

                {/* Bouncing Player Pin */}
                <g>
                  <animateTransform
                    attributeName="transform"
                    type="translate"
                    values="0,0; 0,-8; 0,0"
                    dur="1.5s"
                    repeatCount="indefinite"
                  />
                  {/* Pin Shape */}
                  <path
                    d="M 0 35 C -12 24, -18 12, -18 0 C -18 -12, -10 -20, 0 -20 C 10 -20, 18 -12, 18 0 C 18 12, 12 24, 0 35 Z"
                    fill="url(#lavaStream)"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                  />
                  {/* Inner White Disc */}
                  <circle cx="0" cy="-2" r="10" fill="#ffffff" />
                  <text x="0" y="3" fontSize="11" textAnchor="middle" fontWeight="800" fill="#0f172a">
                    👤
                  </text>
                  {/* "YOU ARE HERE" Tag */}
                  <rect x="-45" y="-38" width="90" height="16" rx="8" fill="#0f172a" stroke="#facc15" strokeWidth="1.5" />
                  <text x="0" y="-26" fill="#facc15" fontSize="8.5" fontWeight="800" textAnchor="middle" letterSpacing="0.5">
                    YOU ARE HERE
                  </text>
                </g>
              </g>
            );
          })()}

          {/* ==============================================================
              LAYER 5: FLOATING CLOUDS (Subtle parallax aesthetic)
             ============================================================== */}
          <g fill="#ffffff" opacity="0.85">
            {/* Cloud 1 */}
            <g transform="translate(60, 160)">
              <ellipse cx="40" cy="20" rx="35" ry="14" />
              <ellipse cx="25" cy="14" rx="20" ry="16" />
              <ellipse cx="55" cy="14" rx="18" ry="12" />
            </g>
            {/* Cloud 2 */}
            <g transform="translate(640, 160)">
              <ellipse cx="50" cy="20" rx="45" ry="15" />
              <ellipse cx="35" cy="12" rx="25" ry="18" />
              <ellipse cx="70" cy="12" rx="22" ry="14" />
            </g>
            {/* Cloud 3 */}
            <g transform="translate(480, 740)">
              <ellipse cx="40" cy="20" rx="35" ry="14" />
              <ellipse cx="25" cy="14" rx="20" ry="16" />
            </g>
            {/* Cloud 4 */}
            <g transform="translate(1020, 340)">
              <ellipse cx="35" cy="16" rx="30" ry="12" />
              <ellipse cx="22" cy="12" rx="16" ry="14" />
            </g>
          </g>
        </svg>

        {/* Floating Quick Legend in Bottom-Right */}
        <div
          style={{
            position: 'absolute',
            bottom: '16px',
            right: '16px',
            background: 'rgba(15, 23, 42, 0.88)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: '16px',
            padding: '10px 16px',
            fontSize: '0.8rem',
            color: '#e2e8f0',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
            zIndex: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }} />
            <span>Mastered</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }} />
            <span>Active Quest</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Lock size={12} color="#94a3b8" />
            <span>Locked</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Swords size={13} color="#ec4899" />
            <span>Boss Spire</span>
          </div>
        </div>
      </div>

      {/* ==============================================================
          INTERACTIVE WORLD DETAIL DRAWER / MODAL
         ============================================================== */}
      {activeSelectedWorld && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px',
          }}
          onClick={() => setSelectedWorldId(null)}
        >
          <div
            className="glass-panel"
            style={{
              maxWidth: '620px',
              width: '100%',
              borderRadius: '24px',
              padding: '32px',
              border: `2px solid ${activeSelectedWorld.theme_color || '#6366f1'}`,
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.6)',
              position: 'relative',
              animation: 'scaleIn 0.2s ease',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedWorldId(null)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: 'none',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-main)',
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>

            {/* Header info */}
            <div style={{ display: 'flex', gap: '18px', alignItems: 'center', marginBottom: '20px' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '18px',
                  background: `${activeSelectedWorld.theme_color}25`,
                  border: `2px solid ${activeSelectedWorld.theme_color}60`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2.2rem',
                  flexShrink: 0,
                }}
              >
                {activeSelectedWorld.icon}
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 800, color: activeSelectedWorld.theme_color, textTransform: 'uppercase' }}>
                    WORLD {activeSelectedWorld.world_number}
                  </span>
                  {activeSelectedWorld.is_completed ? (
                    <span className="badge badge-success">
                      <CheckCircle size={14} /> Mastered
                    </span>
                  ) : activeSelectedWorld.is_unlocked ? (
                    <span className="badge badge-xp">In Progress</span>
                  ) : (
                    <span className="badge badge-locked">
                      <Lock size={14} /> Locked
                    </span>
                  )}
                </div>

                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '4px 0' }}>
                  {activeSelectedWorld.name}
                </h2>
              </div>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '24px' }}>
              {activeSelectedWorld.description}
            </p>

            {/* Topic Milestones (4-Step Learning Roadmap) */}
            {activeSelectedWorld.topics && activeSelectedWorld.topics.length > 0 && (() => {
              const t = activeSelectedWorld.topics[0];
              const isLessonDone = Boolean(t.lesson_completed && t.practice_completed);
              const isGameUnlocked = isLessonDone;
              const isChallengeUnlocked = Boolean(t.game_completed);
              const isAssessmentUnlocked = Boolean(t.challenge_completed);

              return (
                <div style={{ background: 'var(--bg-muted)', padding: '20px', borderRadius: '16px', marginBottom: '24px' }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '12px', fontWeight: 600 }}>
                    CURRICULUM MISSIONS FOR: <strong style={{ color: 'var(--text-main)' }}>{t.title}</strong>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '10px' }}>
                    {/* Step 1: Lesson */}
                    <Link
                      href={`/learn/${t.id}`}
                      style={{
                        padding: '12px',
                        borderRadius: '12px',
                        background: isLessonDone ? 'rgba(16, 185, 129, 0.15)' : 'var(--bg-surface)',
                        border: isLessonDone ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid var(--border-subtle)',
                        textAlign: 'center',
                        textDecoration: 'none',
                        color: 'inherit',
                      }}
                    >
                      <div style={{ fontSize: '1.2rem', marginBottom: '4px' }}>{isLessonDone ? '✅' : '📚'}</div>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>1. Lesson</div>
                      <div style={{ fontSize: '0.7rem', color: isLessonDone ? '#10b981' : 'var(--text-muted)' }}>
                        {isLessonDone ? 'Completed' : 'Start'}
                      </div>
                    </Link>

                    {/* Step 2: Game */}
                    {isGameUnlocked ? (
                      <Link
                        href={`/game/${t.id}`}
                        style={{
                          padding: '12px',
                          borderRadius: '12px',
                          background: t.game_completed ? 'rgba(16, 185, 129, 0.15)' : 'rgba(99, 102, 241, 0.12)',
                          border: t.game_completed ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid rgba(99, 102, 241, 0.3)',
                          textAlign: 'center',
                          textDecoration: 'none',
                          color: 'inherit',
                        }}
                      >
                        <div style={{ fontSize: '1.2rem', marginBottom: '4px' }}>{t.game_completed ? '✅' : '🎮'}</div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>2. Mini Game</div>
                        <div style={{ fontSize: '0.7rem', color: t.game_completed ? '#10b981' : 'var(--color-primary)' }}>
                          {t.game_completed ? 'Cleared' : 'Play Arena'}
                        </div>
                      </Link>
                    ) : (
                      <div
                        style={{
                          padding: '12px',
                          borderRadius: '12px',
                          background: 'var(--bg-surface)',
                          opacity: 0.5,
                          textAlign: 'center',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <div style={{ fontSize: '1.2rem', marginBottom: '4px' }}>🔒</div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>2. Mini Game</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Locked</div>
                      </div>
                    )}

                    {/* Step 3: Coding Challenge */}
                    {isChallengeUnlocked ? (
                      <Link
                        href={`/code/${t.id}`}
                        style={{
                          padding: '12px',
                          borderRadius: '12px',
                          background: t.challenge_completed ? 'rgba(16, 185, 129, 0.15)' : 'rgba(16, 185, 129, 0.1)',
                          border: t.challenge_completed ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid rgba(16, 185, 129, 0.3)',
                          textAlign: 'center',
                          textDecoration: 'none',
                          color: 'inherit',
                        }}
                      >
                        <div style={{ fontSize: '1.2rem', marginBottom: '4px' }}>{t.challenge_completed ? '✅' : '💻'}</div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>3. Challenge</div>
                        <div style={{ fontSize: '0.7rem', color: '#10b981' }}>
                          {t.challenge_completed ? 'Solved' : 'Code Now'}
                        </div>
                      </Link>
                    ) : (
                      <div
                        style={{
                          padding: '12px',
                          borderRadius: '12px',
                          background: 'var(--bg-surface)',
                          opacity: 0.5,
                          textAlign: 'center',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <div style={{ fontSize: '1.2rem', marginBottom: '4px' }}>🔒</div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>3. Challenge</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Locked</div>
                      </div>
                    )}

                    {/* Step 4: Assessment */}
                    {isAssessmentUnlocked ? (
                      <Link
                        href={`/assess/${t.id}`}
                        style={{
                          padding: '12px',
                          borderRadius: '12px',
                          background: t.assessment_completed ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.12)',
                          border: t.assessment_completed ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid rgba(245, 158, 11, 0.3)',
                          textAlign: 'center',
                          textDecoration: 'none',
                          color: 'inherit',
                        }}
                      >
                        <div style={{ fontSize: '1.2rem', marginBottom: '4px' }}>{t.assessment_completed ? '✅' : '🧠'}</div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>4. Quiz</div>
                        <div style={{ fontSize: '0.7rem', color: t.assessment_completed ? '#10b981' : '#f59e0b' }}>
                          {t.assessment_completed ? 'Passed' : 'Test Skill'}
                        </div>
                      </Link>
                    ) : (
                      <div
                        style={{
                          padding: '12px',
                          borderRadius: '12px',
                          background: 'var(--bg-surface)',
                          opacity: 0.5,
                          textAlign: 'center',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <div style={{ fontSize: '1.2rem', marginBottom: '4px' }}>🔒</div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>4. Quiz</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Locked</div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}

            {/* Footer Direct CTA */}
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setSelectedWorldId(null)}
                className="btn-secondary"
                style={{ padding: '12px 20px' }}
              >
                Close Map Card
              </button>

              {activeSelectedWorld.is_unlocked ? (() => {
                const t = activeSelectedWorld.topics?.[0];
                let href = `/learn/${t?.id || ''}`;
                if (t?.lesson_completed && t?.practice_completed && !t?.game_completed) {
                  href = `/game/${t.id}`;
                } else if (t?.game_completed && !t?.challenge_completed) {
                  href = `/code/${t.id}`;
                } else if (t?.challenge_completed && !t?.assessment_completed) {
                  href = `/assess/${t.id}`;
                }
                return (
                  <Link
                    href={href}
                    className="btn-primary"
                    style={{
                      background: `linear-gradient(135deg, ${activeSelectedWorld.theme_color}, #4f46e5)`,
                      padding: '12px 28px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <span>Enter World Journey</span>
                    <ChevronRight size={18} />
                  </Link>
                );
              })() : (
                <button
                  disabled
                  className="btn-secondary"
                  style={{ padding: '12px 24px', opacity: 0.6, cursor: 'not-allowed', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <Lock size={16} />
                  <span>Locked (Complete Preceding World)</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==============================================================
          BOSS BATTLE MODAL
         ============================================================== */}
      {showBossModal && bossInfo && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.7)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px',
          }}
          onClick={() => setShowBossModal(false)}
        >
          <div
            className="glass-panel"
            style={{
              maxWidth: '600px',
              width: '100%',
              borderRadius: '24px',
              padding: '36px',
              border: allWorldsCompleted ? '2px solid #ec4899' : '1px solid var(--border-subtle)',
              boxShadow: '0 25px 60px rgba(236, 72, 153, 0.3)',
              position: 'relative',
              animation: 'scaleIn 0.2s ease',
              textAlign: 'center',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                width: '84px',
                height: '84px',
                borderRadius: '24px',
                background: allWorldsCompleted ? 'rgba(236, 72, 153, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                margin: '0 auto 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '3.5rem',
              }}
            >
              {bossInfo.boss_avatar || '🐉'}
            </div>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#ec4899', fontWeight: 800, fontSize: '0.85rem', marginBottom: '8px' }}>
              <Swords size={16} />
              <span>GRAND FINALE: BEGINNER REALM BOSS</span>
            </div>

            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '12px' }}>
              {bossInfo.title}
            </h2>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '28px' }}>
              {bossInfo.storyline}
            </p>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button
                onClick={() => setShowBossModal(false)}
                className="btn-secondary"
                style={{ padding: '12px 24px' }}
              >
                Close
              </button>

              {allWorldsCompleted ? (
                <Link
                  href="/boss/world-7-functions"
                  className="btn-primary"
                  style={{
                    background: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
                    padding: '12px 32px',
                    fontSize: '1rem',
                    boxShadow: '0 6px 20px rgba(236, 72, 153, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <Swords size={18} />
                  <span>Challenge Boss (+{bossInfo.xp_reward} XP)</span>
                </Link>
              ) : (
                <button
                  disabled
                  className="btn-secondary"
                  style={{ padding: '12px 24px', opacity: 0.6, cursor: 'not-allowed', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <Lock size={16} />
                  <span>Defeat All 7 Worlds to Unlock</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
