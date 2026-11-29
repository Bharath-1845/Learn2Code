'use client';

import React, { useEffect, useRef, useState } from 'react';
import { RefreshCw, Trophy, Sparkles, CheckCircle2, HelpCircle, ArrowRight, Flag } from 'lucide-react';
import confetti from 'canvas-confetti';

interface RedBallGameProps {
  topicId: string;
  onComplete: (score: number) => void;
}

interface StarQuestion {
  prompt: string;
  options: string[];
  correct: string;
  explanation: string;
}

interface MovingPlatform {
  x: number;
  y: number;
  width: number;
  height: number;
  minX?: number;
  maxX?: number;
  minY?: number;
  maxY?: number;
  speed: number;
  dir: number;
  axis: 'x' | 'y';
}

interface LevelConfig {
  worldNumber: number;
  worldName: string;
  levelWidth: number;
  themeColor: string;
  skyGradient: [string, string];
  platformColor: string;
  grassColor: string;
  stars: Array<{ x: number; y: number }>;
  questions: StarQuestion[];
  platforms: Array<{ x: number; y: number; width: number; height: number }>;
  movingPlatforms: MovingPlatform[];
  spikes: Array<{ x: number; y: number; width: number; height: number }>;
  flag: { x: number; y: number; width: number; height: number };
}

// =========================================================================
// PROGRESSIVE 7-WORLD LEVEL DEFINITIONS (More complex & time-consuming step-by-step)
// =========================================================================
const LEVEL_CONFIGS: Record<string, LevelConfig> = {
  // WORLD 1: Foundations (Introductory gentle path)
  'topic-intro-python': {
    worldNumber: 1,
    worldName: 'Forest of Syntax',
    levelWidth: 1100,
    themeColor: '#10b981',
    skyGradient: ['#0f172a', '#064e3b'],
    platformColor: '#1e293b',
    grassColor: '#10b981',
    stars: [
      { x: 260, y: 190 },
      { x: 540, y: 170 },
      { x: 820, y: 200 }
    ],
    questions: [
      {
        prompt: 'Which built-in Python function displays text or numbers to the screen?',
        options: ['print()', 'echo()', 'display()', 'console.log()'],
        correct: 'print()',
        explanation: 'print() is the standard Python 3 function to write output to the console.'
      },
      {
        prompt: 'Which symbol is used for single-line comments in Python?',
        options: ['#', '//', '/*', '--'],
        correct: '#',
        explanation: 'In Python, the hash symbol # indicates the start of a comment.'
      },
      {
        prompt: 'What does print("Py" * 3) output in Python?',
        options: ['PyPyPy', 'Py * 3', 'TypeError', 'Py 3'],
        correct: 'PyPyPy',
        explanation: 'Multiplying a string by an integer repeats it that many times.'
      }
    ],
    platforms: [
      { x: 0, y: 310, width: 220, height: 90 },
      { x: 230, y: 240, width: 130, height: 20 },
      { x: 380, y: 310, width: 180, height: 90 },
      { x: 570, y: 230, width: 130, height: 20 },
      { x: 720, y: 310, width: 380, height: 90 }
    ],
    movingPlatforms: [
      { x: 420, y: 220, width: 80, height: 18, minX: 380, maxX: 520, speed: 1.2, dir: 1, axis: 'x' }
    ],
    spikes: [
      { x: 220, y: 310, width: 30, height: 16 },
      { x: 560, y: 310, width: 30, height: 16 }
    ],
    flag: { x: 1020, y: 235, width: 30, height: 75 }
  },

  // WORLD 2: Variables & Data Vault (More platforms and data types)
  'topic-variables-types': {
    worldNumber: 2,
    worldName: 'Data Vault',
    levelWidth: 1500,
    themeColor: '#6366f1',
    skyGradient: ['#0f172a', '#1e1b4b'],
    platformColor: '#1e293b',
    grassColor: '#6366f1',
    stars: [
      { x: 280, y: 190 },
      { x: 580, y: 150 },
      { x: 890, y: 190 },
      { x: 1220, y: 160 }
    ],
    questions: [
      {
        prompt: 'What is the data type of the variable: score = 42?',
        options: ['int', 'float', 'str', 'bool'],
        correct: 'int',
        explanation: 'Whole numbers without decimal points belong to the int (integer) type.'
      },
      {
        prompt: 'What is the data type of speed = 9.85?',
        options: ['float', 'int', 'double', 'decimal'],
        correct: 'float',
        explanation: 'Numbers with fractional decimal points belong to the float type.'
      },
      {
        prompt: 'What is the result of int("25") + 5 in Python?',
        options: ['30', '"255"', 'TypeError', '25.5'],
        correct: '30',
        explanation: 'int("25") converts string "25" to integer 25, so 25 + 5 = 30.'
      },
      {
        prompt: 'Which of the following is an INVALID variable name in Python?',
        options: ['2nd_hero', 'hero_2', 'heroTwo', '_hero'],
        correct: '2nd_hero',
        explanation: 'Variable names in Python cannot start with a number.'
      }
    ],
    platforms: [
      { x: 0, y: 310, width: 220, height: 90 },
      { x: 250, y: 240, width: 110, height: 20 },
      { x: 380, y: 310, width: 160, height: 90 },
      { x: 550, y: 210, width: 120, height: 20 },
      { x: 690, y: 310, width: 160, height: 90 },
      { x: 860, y: 250, width: 110, height: 20 },
      { x: 990, y: 310, width: 160, height: 90 },
      { x: 1160, y: 220, width: 120, height: 20 },
      { x: 1300, y: 310, width: 200, height: 90 }
    ],
    movingPlatforms: [
      { x: 420, y: 230, width: 80, height: 18, minX: 380, maxX: 510, speed: 1.4, dir: 1, axis: 'x' },
      { x: 1020, y: 230, width: 80, height: 18, minX: 980, maxX: 1120, speed: 1.4, dir: -1, axis: 'x' }
    ],
    spikes: [
      { x: 220, y: 310, width: 30, height: 16 },
      { x: 540, y: 310, width: 30, height: 16 },
      { x: 850, y: 310, width: 30, height: 16 },
      { x: 1150, y: 310, width: 30, height: 16 }
    ],
    flag: { x: 1420, y: 235, width: 30, height: 75 }
  },

  // WORLD 3: Operators Arena (Electric Colosseum with timing & moving obstacles)
  'topic-operators': {
    worldNumber: 3,
    worldName: 'Operator Colosseum',
    levelWidth: 1900,
    themeColor: '#f59e0b',
    skyGradient: ['#0f172a', '#3b2505'],
    platformColor: '#1e293b',
    grassColor: '#f59e0b',
    stars: [
      { x: 260, y: 180 },
      { x: 620, y: 150 },
      { x: 1040, y: 160 },
      { x: 1420, y: 180 }
    ],
    questions: [
      {
        prompt: 'What does floor division 7 // 2 evaluate to in Python?',
        options: ['3', '3.5', '4', '3.0'],
        correct: '3',
        explanation: 'Floor division (//) truncates the decimal fraction and rounds down to the integer 3.'
      },
      {
        prompt: 'What is the modulus remainder of 17 % 5?',
        options: ['2', '3', '3.4', '1'],
        correct: '2',
        explanation: '17 divided by 5 is 3 with a remainder of 2. % returns the remainder.'
      },
      {
        prompt: 'Which operator calculates 2 raised to power 3 (2³) in Python?',
        options: ['2 ** 3', '2 ^ 3', '2 * 3', 'pow(2, 3) only'],
        correct: '2 ** 3',
        explanation: 'In Python, ** is the exponentiation operator. ^ is bitwise XOR!'
      },
      {
        prompt: 'What is the boolean result of 5 == "5" in Python?',
        options: ['False', 'True', 'TypeError', 'None'],
        correct: 'False',
        explanation: 'Python does not coerce types during ==; an integer 5 is never equal to string "5".'
      }
    ],
    platforms: [
      { x: 0, y: 310, width: 200, height: 90 },
      { x: 240, y: 230, width: 100, height: 20 },
      { x: 370, y: 310, width: 150, height: 90 },
      { x: 560, y: 210, width: 110, height: 20 },
      { x: 700, y: 310, width: 180, height: 90 },
      { x: 920, y: 230, width: 100, height: 20 },
      { x: 1070, y: 310, width: 150, height: 90 },
      { x: 1250, y: 210, width: 110, height: 20 },
      { x: 1400, y: 260, width: 100, height: 20 },
      { x: 1550, y: 310, width: 160, height: 90 },
      { x: 1730, y: 310, width: 170, height: 90 }
    ],
    movingPlatforms: [
      { x: 400, y: 220, width: 80, height: 18, minX: 360, maxX: 520, speed: 1.6, dir: 1, axis: 'x' },
      { x: 750, y: 220, width: 80, height: 18, minY: 170, maxY: 270, speed: 1.3, dir: 1, axis: 'y' },
      { x: 1250, y: 230, width: 80, height: 18, minX: 1200, maxX: 1380, speed: 1.7, dir: -1, axis: 'x' }
    ],
    spikes: [
      { x: 200, y: 310, width: 40, height: 16 },
      { x: 520, y: 310, width: 40, height: 16 },
      { x: 880, y: 310, width: 40, height: 16 },
      { x: 1220, y: 310, width: 30, height: 16 },
      { x: 1710, y: 310, width: 20, height: 16 }
    ],
    flag: { x: 1830, y: 235, width: 30, height: 75 }
  },

  // WORLD 4: Decision Dungeon (Castle of Branching: Forked paths and gates)
  'topic-conditions': {
    worldNumber: 4,
    worldName: 'Decision Dungeon',
    levelWidth: 2300,
    themeColor: '#ec4899',
    skyGradient: ['#0f172a', '#4a044e'],
    platformColor: '#1e293b',
    grassColor: '#ec4899',
    stars: [
      { x: 270, y: 170 },
      { x: 680, y: 140 },
      { x: 1150, y: 180 },
      { x: 1580, y: 150 },
      { x: 1950, y: 170 }
    ],
    questions: [
      {
        prompt: 'Which keyword handles an alternative branch when previous conditions were False?',
        options: ['elif', 'else if', 'elseif', 'then'],
        correct: 'elif',
        explanation: 'Python uses "elif" (short for else if).'
      },
      {
        prompt: 'What does the expression True and False evaluate to?',
        options: ['False', 'True', 'None', 'Error'],
        correct: 'False',
        explanation: 'and requires BOTH sides to be True. Since one is False, it evaluates to False.'
      },
      {
        prompt: 'What does not (10 < 5) evaluate to?',
        options: ['True', 'False', 'None', 'Error'],
        correct: 'True',
        explanation: '10 < 5 is False. not False inverts to True.'
      },
      {
        prompt: 'What is strictly required to group code inside an if statement block?',
        options: ['Indentation', 'Curly braces {}', 'Parentheses ()', 'Semicolons ;'],
        correct: 'Indentation',
        explanation: 'Python strictly relies on whitespace indentation to define code blocks.'
      },
      {
        prompt: 'What does True or False evaluate to?',
        options: ['True', 'False', 'None', '1'],
        correct: 'True',
        explanation: 'or requires at least one side to be True.'
      }
    ],
    platforms: [
      { x: 0, y: 310, width: 220, height: 90 },
      { x: 250, y: 220, width: 120, height: 20 },
      { x: 400, y: 310, width: 160, height: 90 },
      { x: 600, y: 190, width: 130, height: 20 },
      { x: 780, y: 310, width: 180, height: 90 },
      { x: 990, y: 240, width: 110, height: 20 },
      { x: 1130, y: 310, width: 180, height: 90 },
      { x: 1350, y: 210, width: 120, height: 20 },
      { x: 1500, y: 310, width: 180, height: 90 },
      { x: 1730, y: 240, width: 110, height: 20 },
      { x: 1870, y: 210, width: 120, height: 20 },
      { x: 2020, y: 310, width: 280, height: 90 }
    ],
    movingPlatforms: [
      { x: 440, y: 220, width: 80, height: 18, minX: 390, maxX: 560, speed: 1.8, dir: 1, axis: 'x' },
      { x: 800, y: 220, width: 80, height: 18, minY: 160, maxY: 270, speed: 1.4, dir: -1, axis: 'y' },
      { x: 1360, y: 220, width: 80, height: 18, minX: 1300, maxX: 1480, speed: 1.8, dir: 1, axis: 'x' }
    ],
    spikes: [
      { x: 220, y: 310, width: 30, height: 16 },
      { x: 560, y: 310, width: 40, height: 16 },
      { x: 960, y: 310, width: 30, height: 16 },
      { x: 1310, y: 310, width: 40, height: 16 },
      { x: 1680, y: 310, width: 50, height: 16 }
    ],
    flag: { x: 2230, y: 235, width: 30, height: 75 }
  },

  // WORLD 5: Loop Mountains (Peaks of Iteration: rhythmic precision & repetitive ascents)
  'topic-loops': {
    worldNumber: 5,
    worldName: 'Loop Mountains',
    levelWidth: 2700,
    themeColor: '#06b6d4',
    skyGradient: ['#0f172a', '#083344'],
    platformColor: '#1e293b',
    grassColor: '#06b6d4',
    stars: [
      { x: 280, y: 170 },
      { x: 740, y: 150 },
      { x: 1280, y: 160 },
      { x: 1820, y: 170 },
      { x: 2320, y: 160 }
    ],
    questions: [
      {
        prompt: 'How many numbers are generated by range(5)?',
        options: ['5 numbers (0 to 4)', '6 numbers (0 to 5)', '4 numbers (1 to 4)', 'Infinite'],
        correct: '5 numbers (0 to 4)',
        explanation: 'range(5) starts at 0 and stops before 5: 0, 1, 2, 3, 4 (5 total).'
      },
      {
        prompt: 'What does range(2, 10, 3) generate?',
        options: ['2, 5, 8', '2, 3, 4', '2, 6, 9', '3, 6, 9'],
        correct: '2, 5, 8',
        explanation: 'Starts at 2, steps by 3: 2, 5, 8 (next would be 11, which exceeds 10).'
      },
      {
        prompt: 'Which keyword immediately exits and stops a loop?',
        options: ['break', 'continue', 'pass', 'stop'],
        correct: 'break',
        explanation: 'break instantly terminates the enclosing loop.'
      },
      {
        prompt: 'Which keyword skips the current iteration and moves to the next turn?',
        options: ['continue', 'skip', 'pass', 'next'],
        correct: 'continue',
        explanation: 'continue skips the rest of the current iteration body.'
      },
      {
        prompt: 'What happens if a while loop condition never becomes False?',
        options: ['Infinite loop', 'Syntax error', 'Loop runs 100 times', 'Python auto-stops'],
        correct: 'Infinite loop',
        explanation: 'A while loop repeats until its condition is False; without a termination it runs forever.'
      }
    ],
    platforms: [
      { x: 0, y: 310, width: 220, height: 90 },
      { x: 250, y: 230, width: 110, height: 20 },
      { x: 400, y: 310, width: 160, height: 90 },
      { x: 600, y: 220, width: 100, height: 20 },
      { x: 730, y: 190, width: 110, height: 20 },
      { x: 890, y: 310, width: 180, height: 90 },
      { x: 1110, y: 240, width: 110, height: 20 },
      { x: 1250, y: 200, width: 120, height: 20 },
      { x: 1420, y: 310, width: 180, height: 90 },
      { x: 1640, y: 240, width: 110, height: 20 },
      { x: 1780, y: 210, width: 120, height: 20 },
      { x: 1950, y: 310, width: 180, height: 90 },
      { x: 2170, y: 230, width: 110, height: 20 },
      { x: 2310, y: 200, width: 120, height: 20 },
      { x: 2480, y: 310, width: 220, height: 90 }
    ],
    movingPlatforms: [
      { x: 420, y: 210, width: 80, height: 18, minX: 380, maxX: 560, speed: 2.0, dir: 1, axis: 'x' },
      { x: 920, y: 220, width: 80, height: 18, minY: 160, maxY: 270, speed: 1.6, dir: 1, axis: 'y' },
      { x: 1460, y: 220, width: 80, height: 18, minX: 1410, maxX: 1600, speed: 2.0, dir: -1, axis: 'x' },
      { x: 1980, y: 220, width: 80, height: 18, minY: 160, maxY: 270, speed: 1.6, dir: -1, axis: 'y' }
    ],
    spikes: [
      { x: 220, y: 310, width: 30, height: 16 },
      { x: 560, y: 310, width: 40, height: 16 },
      { x: 850, y: 310, width: 40, height: 16 },
      { x: 1070, y: 310, width: 40, height: 16 },
      { x: 1600, y: 310, width: 40, height: 16 },
      { x: 2130, y: 310, width: 40, height: 16 },
      { x: 2430, y: 310, width: 50, height: 16 }
    ],
    flag: { x: 2630, y: 235, width: 30, height: 75 }
  },

  // WORLD 6: Collection City (Metropolis of Inventories: high verticality & indexing)
  'topic-collections': {
    worldNumber: 6,
    worldName: 'Collection City',
    levelWidth: 3100,
    themeColor: '#8b5cf6',
    skyGradient: ['#0f172a', '#2e1065'],
    platformColor: '#1e293b',
    grassColor: '#8b5cf6',
    stars: [
      { x: 290, y: 160 },
      { x: 780, y: 140 },
      { x: 1340, y: 150 },
      { x: 1880, y: 160 },
      { x: 2380, y: 150 },
      { x: 2800, y: 160 }
    ],
    questions: [
      {
        prompt: 'In Python lists, what is the index of the first element?',
        options: ['0', '1', '-1', 'None'],
        correct: '0',
        explanation: 'Python uses zero-based indexing; list[0] is always the first item.'
      },
      {
        prompt: 'What does items[-1] return in Python?',
        options: ['The last element', 'The first element', 'IndexError', 'None'],
        correct: 'The last element',
        explanation: 'Negative indexing starts from the end: -1 is the last item.'
      },
      {
        prompt: 'Which method adds a new element to the end of a list?',
        options: ['.append()', '.push()', '.add()', '.insertEnd()'],
        correct: '.append()',
        explanation: 'my_list.append(item) adds an element to the end.'
      },
      {
        prompt: 'What does nums = [10, 20, 30, 40]; nums[1:3] evaluate to?',
        options: ['[20, 30]', '[10, 20, 30]', '[20, 30, 40]', '[10, 20]'],
        correct: '[20, 30]',
        explanation: 'Slicing [1:3] takes indices 1 and 2, stopping before index 3.'
      },
      {
        prompt: 'Which function returns the total count of elements in a list or dictionary?',
        options: ['len()', 'size()', 'count()', 'length()'],
        correct: 'len()',
        explanation: 'The built-in len() function returns collection length.'
      },
      {
        prompt: 'How do you access the value of key "mana" in player = {"mana": 100}?',
        options: ['player["mana"]', 'player.mana()', 'player(mana)', 'player->mana'],
        correct: 'player["mana"]',
        explanation: 'Dictionary lookup uses square brackets with the key name: dict[key].'
      }
    ],
    platforms: [
      { x: 0, y: 310, width: 220, height: 90 },
      { x: 250, y: 220, width: 120, height: 20 },
      { x: 420, y: 310, width: 160, height: 90 },
      { x: 620, y: 210, width: 110, height: 20 },
      { x: 760, y: 180, width: 120, height: 20 },
      { x: 920, y: 310, width: 180, height: 90 },
      { x: 1160, y: 230, width: 110, height: 20 },
      { x: 1310, y: 190, width: 120, height: 20 },
      { x: 1480, y: 310, width: 180, height: 90 },
      { x: 1710, y: 240, width: 110, height: 20 },
      { x: 1860, y: 200, width: 120, height: 20 },
      { x: 2030, y: 310, width: 180, height: 90 },
      { x: 2260, y: 230, width: 110, height: 20 },
      { x: 2400, y: 190, width: 120, height: 20 },
      { x: 2560, y: 310, width: 180, height: 90 },
      { x: 2770, y: 220, width: 120, height: 20 },
      { x: 2930, y: 310, width: 170, height: 90 }
    ],
    movingPlatforms: [
      { x: 430, y: 210, width: 80, height: 18, minX: 380, maxX: 580, speed: 2.1, dir: 1, axis: 'x' },
      { x: 950, y: 220, width: 80, height: 18, minY: 150, maxY: 270, speed: 1.7, dir: 1, axis: 'y' },
      { x: 1520, y: 220, width: 80, height: 18, minX: 1460, maxX: 1680, speed: 2.1, dir: -1, axis: 'x' },
      { x: 2060, y: 220, width: 80, height: 18, minY: 150, maxY: 270, speed: 1.7, dir: -1, axis: 'y' }
    ],
    spikes: [
      { x: 220, y: 310, width: 30, height: 16 },
      { x: 580, y: 310, width: 40, height: 16 },
      { x: 880, y: 310, width: 40, height: 16 },
      { x: 1100, y: 310, width: 60, height: 16 },
      { x: 1430, y: 310, width: 50, height: 16 },
      { x: 1660, y: 310, width: 50, height: 16 },
      { x: 2210, y: 310, width: 50, height: 16 },
      { x: 2520, y: 310, width: 40, height: 16 },
      { x: 2890, y: 310, width: 40, height: 16 }
    ],
    flag: { x: 3040, y: 235, width: 30, height: 75 }
  },

  // WORLD 7: Function Factory (The Grand Assembly: ultimate multi-stage obstacle course)
  'topic-functions': {
    worldNumber: 7,
    worldName: 'Function Factory',
    levelWidth: 3500,
    themeColor: '#f97316',
    skyGradient: ['#0f172a', '#431407'],
    platformColor: '#1e293b',
    grassColor: '#f97316',
    stars: [
      { x: 300, y: 160 },
      { x: 820, y: 140 },
      { x: 1420, y: 150 },
      { x: 2020, y: 160 },
      { x: 2600, y: 150 },
      { x: 3120, y: 160 }
    ],
    questions: [
      {
        prompt: 'Which keyword is used to declare and define a function in Python?',
        options: ['def', 'func', 'function', 'define'],
        correct: 'def',
        explanation: 'def begins a function definition: def my_function():'
      },
      {
        prompt: 'What keyword sends a computed value back to the caller?',
        options: ['return', 'output', 'send', 'yield'],
        correct: 'return',
        explanation: 'return gives back the calculated result to whoever called the function.'
      },
      {
        prompt: 'What does a Python function return if it lacks a return statement?',
        options: ['None', '0', 'False', 'Error'],
        correct: 'None',
        explanation: 'In Python, functions without an explicit return statement return the None value.'
      },
      {
        prompt: 'What are the variables listed inside the parentheses of a function definition called?',
        options: ['Parameters', 'Arguments', 'Globals', 'Keys'],
        correct: 'Parameters',
        explanation: 'Parameters are the placeholders defined in the function signature.'
      },
      {
        prompt: 'Can a Python function have default parameter values (e.g. def add(a, b=10))?',
        options: ['Yes', 'No', 'Only in Python 2', 'Never'],
        correct: 'Yes',
        explanation: 'Python fully supports default parameter values.'
      },
      {
        prompt: 'What is a multi-line string at the top of a function used for documentation called?',
        options: ['Docstring', 'Comment header', 'Metadata', 'Module tag'],
        correct: 'Docstring',
        explanation: 'A docstring documents function behavior and is accessible via help().'
      }
    ],
    platforms: [
      { x: 0, y: 310, width: 220, height: 90 },
      { x: 260, y: 220, width: 120, height: 20 },
      { x: 440, y: 310, width: 160, height: 90 },
      { x: 650, y: 210, width: 110, height: 20 },
      { x: 800, y: 180, width: 120, height: 20 },
      { x: 970, y: 310, width: 180, height: 90 },
      { x: 1210, y: 230, width: 110, height: 20 },
      { x: 1390, y: 190, width: 120, height: 20 },
      { x: 1570, y: 310, width: 180, height: 90 },
      { x: 1810, y: 240, width: 110, height: 20 },
      { x: 1990, y: 200, width: 120, height: 20 },
      { x: 2180, y: 310, width: 180, height: 90 },
      { x: 2430, y: 230, width: 110, height: 20 },
      { x: 2580, y: 190, width: 120, height: 20 },
      { x: 2750, y: 310, width: 180, height: 90 },
      { x: 2980, y: 230, width: 110, height: 20 },
      { x: 3100, y: 190, width: 120, height: 20 },
      { x: 3280, y: 310, width: 220, height: 90 }
    ],
    movingPlatforms: [
      { x: 460, y: 210, width: 80, height: 18, minX: 420, maxX: 630, speed: 2.2, dir: 1, axis: 'x' },
      { x: 1020, y: 220, width: 80, height: 18, minY: 150, maxY: 270, speed: 1.8, dir: 1, axis: 'y' },
      { x: 1620, y: 220, width: 80, height: 18, minX: 1550, maxX: 1780, speed: 2.2, dir: -1, axis: 'x' },
      { x: 2220, y: 220, width: 80, height: 18, minY: 150, maxY: 270, speed: 1.8, dir: -1, axis: 'y' },
      { x: 2790, y: 210, width: 80, height: 18, minX: 2730, maxX: 2960, speed: 2.3, dir: 1, axis: 'x' }
    ],
    spikes: [
      { x: 220, y: 310, width: 40, height: 16 },
      { x: 600, y: 310, width: 50, height: 16 },
      { x: 920, y: 310, width: 50, height: 16 },
      { x: 1150, y: 310, width: 60, height: 16 },
      { x: 1510, y: 310, width: 60, height: 16 },
      { x: 1750, y: 310, width: 60, height: 16 },
      { x: 2120, y: 310, width: 60, height: 16 },
      { x: 2360, y: 310, width: 70, height: 16 },
      { x: 2700, y: 310, width: 50, height: 16 },
      { x: 3220, y: 310, width: 60, height: 16 }
    ],
    flag: { x: 3420, y: 235, width: 30, height: 75 }
  }
};

export default function RedBallGame({ topicId, onComplete }: RedBallGameProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Retrieve level config or fallback to World 1
  const level = LEVEL_CONFIGS[topicId] || LEVEL_CONFIGS['topic-intro-python'];

  // State
  const [starsCollected, setStarsCollected] = useState(0);
  const [totalStars] = useState(level.stars.length);
  const [gameWon, setGameWon] = useState(false);
  const [lives, setLives] = useState(3);

  // Active Star Question Modal State
  const [activeQuestion, setActiveQuestion] = useState<{
    index: number;
    question: StarQuestion;
  } | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean | null>(null);

  // Game state ref
  const gameStateRef = useRef({
    ball: {
      x: 60,
      y: 280,
      radius: 16,
      vx: 0,
      vy: 0,
      rotation: 0,
      isGrounded: false,
    },
    keys: {
      left: false,
      right: false,
      up: false,
    },
    stars: level.stars.map((s, idx) => ({ ...s, collected: false, index: idx })),
    movingPlatforms: level.movingPlatforms.map(p => ({ ...p })),
    particles: [] as Array<{ x: number; y: number; vx: number; vy: number; color: string; life: number }>,
    cameraX: 0,
    gameOver: false,
    isPaused: false,
  });

  // Handle answering a star question
  const handleAnswerQuestion = (option: string) => {
    if (!activeQuestion) return;
    setSelectedOption(option);

    if (option === activeQuestion.question.correct) {
      setIsAnswerCorrect(true);

      // Mark star collected in state ref
      const starObj = gameStateRef.current.stars[activeQuestion.index];
      if (starObj) {
        starObj.collected = true;
      }

      // Star sparkle particles
      for (let i = 0; i < 30; i++) {
        gameStateRef.current.particles.push({
          x: starObj.x,
          y: starObj.y,
          vx: (Math.random() - 0.5) * 7,
          vy: (Math.random() - 0.5) * 7,
          color: '#f59e0b',
          life: 45,
        });
      }

      setStarsCollected(prev => prev + 1);

      // Close modal and resume after brief success feedback
      setTimeout(() => {
        setActiveQuestion(null);
        setSelectedOption(null);
        setIsAnswerCorrect(null);
        gameStateRef.current.isPaused = false;
      }, 700);
    } else {
      setIsAnswerCorrect(false);
    }
  };

  const restartGame = () => {
    const s = gameStateRef.current;
    s.ball.x = 60;
    s.ball.y = 280;
    s.ball.vx = 0;
    s.ball.vy = 0;
    s.ball.rotation = 0;
    s.ball.isGrounded = false;
    s.stars.forEach((st) => (st.collected = false));
    s.gameOver = false;
    s.isPaused = false;
    s.cameraX = 0;
    setStarsCollected(0);
    setActiveQuestion(null);
    setSelectedOption(null);
    setIsAnswerCorrect(null);
    setGameWon(false);
    setLives(3);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const handleKeyDown = (e: KeyboardEvent) => {
      const keys = gameStateRef.current.keys;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = true;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
        keys.up = true;
        e.preventDefault();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const keys = gameStateRef.current.keys;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') keys.up = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    // ==========================================
    // MAIN GAME PHYSICS & RENDER LOOP
    // ==========================================
    const loop = () => {
      const state = gameStateRef.current;
      const b = state.ball;
      const keys = state.keys;

      // When answering a star question, pause physics
      if (!state.isPaused && !state.gameOver) {
        // 1. Controls & Acceleration
        const accel = 0.55;
        const friction = 0.86;
        const maxSpeed = 5.5;
        const gravity = 0.52;
        const jumpStrength = -11.5;

        if (keys.left) {
          b.vx -= accel;
          b.rotation -= 0.12;
        }
        if (keys.right) {
          b.vx += accel;
          b.rotation += 0.12;
        }

        b.vx *= friction;
        if (Math.abs(b.vx) > maxSpeed) b.vx = Math.sign(b.vx) * maxSpeed;

        // Jump
        if (keys.up && b.isGrounded) {
          b.vy = jumpStrength;
          b.isGrounded = false;
          // Jump puff particles
          for (let i = 0; i < 6; i++) {
            state.particles.push({
              x: b.x,
              y: b.y + b.radius,
              vx: (Math.random() - 0.5) * 3,
              vy: Math.random() * -2,
              color: 'rgba(255, 255, 255, 0.4)',
              life: 18,
            });
          }
        }

        // Apply gravity & motion
        b.vy += gravity;
        b.x += b.vx;
        b.y += b.vy;

        // Left boundary
        if (b.x - b.radius < 0) {
          b.x = b.radius;
          b.vx = 0;
        }
        // Right boundary
        if (b.x + b.radius > level.levelWidth) {
          b.x = level.levelWidth - b.radius;
          b.vx = 0;
        }

        // 2. Update Moving Platforms
        state.movingPlatforms.forEach(mp => {
          if (mp.axis === 'x' && mp.minX !== undefined && mp.maxX !== undefined) {
            mp.x += mp.speed * mp.dir;
            if (mp.x <= mp.minX || mp.x >= mp.maxX) mp.dir *= -1;
          } else if (mp.axis === 'y' && mp.minY !== undefined && mp.maxY !== undefined) {
            mp.y += mp.speed * mp.dir;
            if (mp.y <= mp.minY || mp.y >= mp.maxY) mp.dir *= -1;
          }
        });

        // 3. Collision with Static & Moving Platforms
        b.isGrounded = false;
        const allPlatforms = [...level.platforms, ...state.movingPlatforms];

        for (const p of allPlatforms) {
          if (b.x + b.radius * 0.7 > p.x && b.x - b.radius * 0.7 < p.x + p.width) {
            // Landing on top
            if (b.y + b.radius >= p.y && b.y - b.radius < p.y && b.vy >= 0) {
              b.y = p.y - b.radius;
              b.vy = 0;
              b.isGrounded = true;

              // If moving platform, carry the ball
              const isMoving = 'speed' in p;
              if (isMoving) {
                const mp = p as MovingPlatform;
                if (mp.axis === 'x') b.x += mp.speed * mp.dir;
                if (mp.axis === 'y') b.y += mp.speed * mp.dir;
              }
            }
            // Hitting underside
            else if (b.y - b.radius <= p.y + p.height && b.y + b.radius > p.y + p.height && b.vy < 0) {
              b.y = p.y + p.height + b.radius;
              b.vy = 0;
            }
          }
        }

        // 4. Collision with Spikes
        for (const sp of level.spikes) {
          if (
            b.x + b.radius > sp.x &&
            b.x - b.radius < sp.x + sp.width &&
            b.y + b.radius > sp.y &&
            b.y - b.radius < sp.y + sp.height
          ) {
            // Hurt & Respawn
            b.x = Math.max(60, b.x - 220);
            b.y = 260;
            b.vx = 0;
            b.vy = 0;
            setLives((l) => Math.max(0, l - 1));
            for (let i = 0; i < 20; i++) {
              state.particles.push({
                x: sp.x + 10,
                y: sp.y,
                vx: (Math.random() - 0.5) * 6,
                vy: (Math.random() - 0.5) * 6,
                color: '#ef4444',
                life: 30,
              });
            }
          }
        }

        // Pit fall check
        if (b.y > 420) {
          b.x = Math.max(60, b.x - 220);
          b.y = 260;
          b.vx = 0;
          b.vy = 0;
          setLives((l) => Math.max(0, l - 1));
        }

        // 5. Star Touch -> Triggers Star Question Modal!
        state.stars.forEach((st) => {
          if (!st.collected) {
            const dist = Math.hypot(b.x - st.x, b.y - st.y);
            if (dist < b.radius + 16) {
              // Pause game and trigger question modal
              state.isPaused = true;
              const q = level.questions[st.index] || level.questions[0];
              setActiveQuestion({ index: st.index, question: q });
            }
          }
        });

        // 6. Finish Flag Check
        const fl = level.flag;
        const allStarsCollected = state.stars.every(st => st.collected);

        if (
          b.x + b.radius > fl.x &&
          b.y + b.radius > fl.y &&
          b.x - b.radius < fl.x + fl.width + 40 &&
          !state.gameOver
        ) {
          if (allStarsCollected) {
            state.gameOver = true;
            setGameWon(true);
            confetti({
              particleCount: 100,
              spread: 80,
              origin: { y: 0.6 },
            });
            onComplete(1.0);
          }
        }
      }

      // Smooth Camera Tracking (Centers on ball, clamps to level width)
      const targetCamX = Math.max(0, Math.min(level.levelWidth - 820, b.x - 380));
      state.cameraX += (targetCamX - state.cameraX) * 0.15;

      // Update Particles
      for (let i = state.particles.length - 1; i >= 0; i--) {
        const p = state.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1;
        if (p.life <= 0) state.particles.splice(i, 1);
      }

      // ==========================================
      // RENDERING CANVAS
      // ==========================================
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background Sky Gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      skyGrad.addColorStop(0, level.skyGradient[0]);
      skyGrad.addColorStop(1, level.skyGradient[1]);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Starry Background Dots
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      const dots = [
        [40, 50], [120, 80], [210, 40], [330, 90], [450, 45],
        [560, 75], [680, 35], [780, 80], [280, 110], [620, 120]
      ];
      dots.forEach(([dx, dy]) => {
        ctx.beginPath();
        ctx.arc(dx, dy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Parallax Distant Mountains (moves slower than camera)
      ctx.save();
      ctx.translate(-state.cameraX * 0.25, 0);
      ctx.fillStyle = 'rgba(30, 27, 75, 0.45)';
      ctx.beginPath();
      ctx.moveTo(-100, 310);
      for (let mx = -100; mx < level.levelWidth + 300; mx += 260) {
        ctx.lineTo(mx + 130, 170);
        ctx.lineTo(mx + 260, 310);
      }
      ctx.fill();
      ctx.restore();

      // ==========================================
      // WORLD-SPACE RENDERING (Platforms, Hazards, Stars, Ball)
      // ==========================================
      ctx.save();
      ctx.translate(-state.cameraX, 0);

      // Render Static & Moving Platforms
      const renderPlatforms = [...level.platforms, ...state.movingPlatforms];
      for (const p of renderPlatforms) {
        // Platform top grass highlight
        ctx.fillStyle = level.grassColor;
        ctx.fillRect(p.x, p.y, p.width, 5);

        // Platform stone body
        const platGrad = ctx.createLinearGradient(0, p.y, 0, p.y + p.height);
        platGrad.addColorStop(0, level.platformColor);
        platGrad.addColorStop(1, '#0b0f19');
        ctx.fillStyle = platGrad;
        ctx.fillRect(p.x, p.y + 5, p.width, p.height - 5);

        // Platform border hairline
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.strokeRect(p.x, p.y, p.width, p.height);
      }

      // Render Spikes
      for (const sp of level.spikes) {
        ctx.fillStyle = '#ef4444';
        const spikeCount = Math.max(2, Math.floor(sp.width / 12));
        const wStep = sp.width / spikeCount;
        for (let sIdx = 0; sIdx < spikeCount; sIdx++) {
          ctx.beginPath();
          ctx.moveTo(sp.x + sIdx * wStep, sp.y + sp.height);
          ctx.lineTo(sp.x + sIdx * wStep + wStep / 2, sp.y);
          ctx.lineTo(sp.x + (sIdx + 1) * wStep, sp.y + sp.height);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Render Stars with Python Star Aura
      state.stars.forEach((st) => {
        if (!st.collected) {
          ctx.save();
          ctx.translate(st.x, st.y);
          ctx.shadowColor = '#f59e0b';
          ctx.shadowBlur = 14;
          ctx.fillStyle = '#f59e0b';

          // Star shape
          ctx.beginPath();
          for (let i = 0; i < 5; i++) {
            ctx.lineTo(Math.cos(((18 + i * 72) * Math.PI) / 180) * 12, -Math.sin(((18 + i * 72) * Math.PI) / 180) * 12);
            ctx.lineTo(Math.cos(((54 + i * 72) * Math.PI) / 180) * 5, -Math.sin(((54 + i * 72) * Math.PI) / 180) * 5);
          }
          ctx.closePath();
          ctx.fill();

          // Question Mark icon inside star
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 9px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('?', 0, 3);

          ctx.restore();
        }
      });

      // Render Finish Flag
      const flg = level.flag;
      const allStarsDone = state.stars.every(st => st.collected);

      // Flagpole
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(flg.x, flg.y, 4, flg.height);

      // Flag banner (Glows green when unlocked!)
      ctx.save();
      if (allStarsDone) {
        ctx.shadowColor = '#10b981';
        ctx.shadowBlur = 18;
        ctx.fillStyle = '#10b981';
      } else {
        ctx.fillStyle = '#64748b'; // Locked gray flag
      }
      ctx.beginPath();
      ctx.moveTo(flg.x + 4, flg.y);
      ctx.lineTo(flg.x + 36, flg.y + 16);
      ctx.lineTo(flg.x + 4, flg.y + 32);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Render Particles
      for (const pt of state.particles) {
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render Red Ball
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rotation);

      // 3D Red Sphere Gradient
      const ballGrad = ctx.createRadialGradient(-4, -5, 2, 0, 0, b.radius);
      ballGrad.addColorStop(0, '#f87171');
      ballGrad.addColorStop(0.5, '#ef4444');
      ballGrad.addColorStop(1, '#991b1b');
      ctx.fillStyle = ballGrad;
      ctx.shadowColor = 'rgba(239, 68, 68, 0.45)';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
      ctx.fill();

      // Ball Eyes
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(4, -3, 3.5, 0, Math.PI * 2);
      ctx.arc(-2, -3, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Eye pupils
      const lookOffset = Math.sign(b.vx || 1) * 1.5;
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(4 + lookOffset, -3, 1.8, 0, Math.PI * 2);
      ctx.arc(-2 + lookOffset, -3, 1.8, 0, Math.PI * 2);
      ctx.fill();

      // Smile
      ctx.strokeStyle = '#7f1d1d';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(1, 2, 4, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();

      ctx.restore();

      ctx.restore(); // Restore camera translation

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      cancelAnimationFrame(animId);
    };
  }, [topicId, onComplete, level]);

  const allStarsDone = starsCollected >= totalStars;

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: '820px', margin: '0 auto' }}>
      {/* HUD Header Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 18px',
          background: 'rgba(15, 23, 42, 0.9)',
          backdropFilter: 'blur(12px)',
          borderRadius: '16px 16px 0 0',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderBottom: 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '1.2rem' }}>🔴</span>
            <div>
              <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--text-main)' }}>
                World {level.worldNumber}: {level.worldName}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Difficulty: {level.worldNumber >= 5 ? 'High (Longer Run)' : level.worldNumber >= 3 ? 'Medium' : 'Introductory'}
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(245, 158, 11, 0.15)',
              color: '#f59e0b',
              padding: '5px 12px',
              borderRadius: '999px',
              fontSize: '0.85rem',
              fontWeight: 700,
            }}
          >
            <Sparkles size={14} />
            <span>
              Stars: {starsCollected} / {totalStars}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Goal Flag Status */}
          <span
            style={{
              fontSize: '0.8rem',
              fontWeight: 700,
              color: allStarsDone ? '#10b981' : '#94a3b8',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <Flag size={14} />
            {allStarsDone ? 'Goal Unlocked! Reach the Flag 🏁' : `Collect all ${totalStars} stars to unlock goal`}
          </span>

          <button
            onClick={restartGame}
            title="Restart Level"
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
            <RefreshCw size={13} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Canvas Viewport */}
      <div
        style={{
          position: 'relative',
          borderRadius: '0 0 16px 16px',
          overflow: 'hidden',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
        }}
      >
        <canvas
          ref={canvasRef}
          width={820}
          height={380}
          style={{
            display: 'block',
            width: '100%',
            height: 'auto',
            background: '#0b0f19',
          }}
        />

        {/* =========================================================================
            STAR QUESTION MODAL (Triggers for EACH STAR!)
           ========================================================================= */}
        {activeQuestion && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(11, 15, 25, 0.88)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              zIndex: 10,
            }}
          >
            <div
              style={{
                background: 'var(--bg-surface)',
                border: '2px solid var(--color-accent-gold)',
                borderRadius: '16px',
                padding: '24px 28px',
                maxWidth: '520px',
                width: '100%',
                boxShadow: '0 16px 36px rgba(0, 0, 0, 0.6)',
                textAlign: 'center',
                animation: 'scaleIn 0.2s ease',
              }}
            >
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '12px',
                  background: 'rgba(245, 158, 11, 0.15)',
                  color: 'var(--color-accent-gold)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 10px',
                }}
              >
                <Sparkles size={24} />
              </div>

              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-accent-gold)', marginBottom: '4px' }}>
                ⭐ STAR {activeQuestion.index + 1} OF {totalStars} QUESTION
              </div>

              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '8px', color: 'var(--text-main)' }}>
                Solve to Collect Star!
              </h3>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '18px', lineHeight: 1.5 }}>
                {activeQuestion.question.prompt}
              </p>

              {/* Feedback Alert */}
              {isAnswerCorrect === false && (
                <div
                  style={{
                    background: 'rgba(239, 68, 68, 0.12)',
                    color: '#ef4444',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    fontSize: '0.85rem',
                    marginBottom: '14px',
                  }}
                >
                  ❌ Not quite. Review the options and try again!
                </div>
              )}

              {isAnswerCorrect === true && (
                <div
                  style={{
                    background: 'rgba(16, 185, 129, 0.15)',
                    color: '#10b981',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    fontSize: '0.85rem',
                    marginBottom: '14px',
                    fontWeight: 700,
                  }}
                >
                  ✓ Correct! Star collected!
                </div>
              )}

              {/* Option Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {activeQuestion.question.options.map((opt, oIdx) => {
                  const isSelected = selectedOption === opt;
                  const isCorrect = opt === activeQuestion.question.correct;
                  let bg = 'var(--bg-muted)';
                  let border = 'var(--border-subtle)';

                  if (isSelected) {
                    if (isCorrect) {
                      bg = 'rgba(16, 185, 129, 0.25)';
                      border = '#10b981';
                    } else {
                      bg = 'rgba(239, 68, 68, 0.25)';
                      border = '#ef4444';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      disabled={isAnswerCorrect === true}
                      onClick={() => handleAnswerQuestion(opt)}
                      style={{
                        padding: '12px 14px',
                        borderRadius: '10px',
                        background: bg,
                        border: `1px solid ${border}`,
                        color: 'var(--text-main)',
                        fontSize: '0.88rem',
                        fontFamily: 'var(--font-code)',
                        fontWeight: 600,
                        cursor: isAnswerCorrect === true ? 'default' : 'pointer',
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
        )}

        {/* Victory Celebration Overlay */}
        {gameWon && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(11, 15, 25, 0.92)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
              zIndex: 20,
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '3.5rem', marginBottom: '10px' }}>🏁</div>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '8px' }}>
              Level Cleared! World {level.worldNumber} Mastered!
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '440px', marginBottom: '20px' }}>
              You solved all {totalStars} Python questions, collected every star, and safely navigated Red Ball to the goal flag!
            </p>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(16, 185, 129, 0.15)',
                color: '#10b981',
                padding: '8px 20px',
                borderRadius: '999px',
                fontWeight: 700,
                fontSize: '1rem',
                marginBottom: '24px',
              }}
            >
              <Trophy size={18} />
              <span>Level Complete (+50 XP)</span>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={restartGame} className="btn-secondary" style={{ padding: '10px 20px' }}>
                <RefreshCw size={15} />
                <span>Play Again</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Touch & On-Screen Controls Footer */}
      <div
        style={{
          marginTop: '14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
          padding: '12px 18px',
          background: 'var(--bg-muted)',
          borderRadius: '14px',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
          ⌨️ Controls: Use <kbd style={{ background: '#1e293b', padding: '2px 6px', borderRadius: '4px' }}>◀</kbd>{' '}
          <kbd style={{ background: '#1e293b', padding: '2px 6px', borderRadius: '4px' }}>▶</kbd> or{' '}
          <kbd style={{ background: '#1e293b', padding: '2px 6px', borderRadius: '4px' }}>A</kbd>{' '}
          <kbd style={{ background: '#1e293b', padding: '2px 6px', borderRadius: '4px' }}>D</kbd> to roll, and{' '}
          <kbd style={{ background: '#1e293b', padding: '2px 6px', borderRadius: '4px' }}>Space</kbd> /{' '}
          <kbd style={{ background: '#1e293b', padding: '2px 6px', borderRadius: '4px' }}>▲</kbd> to Jump!
        </div>

        {/* Clickable Mobile/Mouse Buttons */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onMouseDown={() => (gameStateRef.current.keys.left = true)}
            onMouseUp={() => (gameStateRef.current.keys.left = false)}
            onTouchStart={() => (gameStateRef.current.keys.left = true)}
            onTouchEnd={() => (gameStateRef.current.keys.left = false)}
            style={{
              padding: '8px 16px',
              background: '#1e293b',
              color: '#fff',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 700,
            }}
          >
            ◀ Left
          </button>
          <button
            onMouseDown={() => (gameStateRef.current.keys.up = true)}
            onMouseUp={() => (gameStateRef.current.keys.up = false)}
            onTouchStart={() => (gameStateRef.current.keys.up = true)}
            onTouchEnd={() => (gameStateRef.current.keys.up = false)}
            style={{
              padding: '8px 18px',
              background: 'var(--color-primary)',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 700,
            }}
          >
            ▲ Jump
          </button>
          <button
            onMouseDown={() => (gameStateRef.current.keys.right = true)}
            onMouseUp={() => (gameStateRef.current.keys.right = false)}
            onTouchStart={() => (gameStateRef.current.keys.right = true)}
            onTouchEnd={() => (gameStateRef.current.keys.right = false)}
            style={{
              padding: '8px 16px',
              background: '#1e293b',
              color: '#fff',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 700,
            }}
          >
            Right ▶
          </button>
        </div>
      </div>
    </div>
  );
}
