'use client';

import React, { useState } from 'react';
import { challengeApi } from '@/lib/api';
import { Play, RotateCcw, Sparkles, Terminal, CheckCircle2, AlertTriangle } from 'lucide-react';

interface InteractiveLabProps {
  topicId: string;
  starterCode: string;
}

export default function InteractiveLab({ topicId, starterCode }: InteractiveLabProps) {
  // Code Runner State
  const [code, setCode] = useState(starterCode);
  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);

  // ----------------------------------------------------
  // Simulator 1: Operators Arena Calculator
  // ----------------------------------------------------
  const [opA, setOpA] = useState('7');
  const [opB, setOpB] = useState('2');
  const [selectedOp, setSelectedOp] = useState('//');

  const calculateOperator = () => {
    try {
      const numA = Number(opA);
      const numB = Number(opB);
      const isNumA = !isNaN(numA) && opA.trim() !== '';
      const isNumB = !isNaN(numB) && opB.trim() !== '';

      let resVal: any = '';
      let typeName = '';
      let explanation = '';

      switch (selectedOp) {
        case '+':
          if (isNumA && isNumB) {
            resVal = numA + numB;
            typeName = Number.isInteger(resVal) ? 'int' : 'float';
            explanation = `Adds ${numA} and ${numB} together.`;
          } else {
            resVal = `"${opA}${opB}"`;
            typeName = 'str';
            explanation = `String concatenation joins "${opA}" and "${opB}" into one text.`;
          }
          break;
        case '-':
          resVal = numA - numB;
          typeName = Number.isInteger(resVal) ? 'int' : 'float';
          explanation = `Subtracts ${numB} from ${numA}.`;
          break;
        case '*':
          if (isNumA && isNumB) {
            resVal = numA * numB;
            typeName = Number.isInteger(resVal) ? 'int' : 'float';
            explanation = `Multiplies ${numA} by ${numB}.`;
          } else if (!isNumA && isNumB && Number.isInteger(numB) && numB >= 0) {
            resVal = `"${opA.repeat(numB)}"`;
            typeName = 'str';
            explanation = `String multiplication repeats "${opA}" ${numB} times!`;
          } else {
            resVal = 'TypeError';
            explanation = 'Cannot multiply these data types.';
          }
          break;
        case '/':
          if (numB === 0) {
            return { result: 'ZeroDivisionError', type: 'error', explanation: 'Division by zero is undefined in Python!' };
          }
          resVal = (numA / numB).toFixed(2).replace(/\.00$/, '.0');
          typeName = 'float';
          explanation = `True division ALWAYS yields a float in Python (e.g. 7 / 2 = 3.5).`;
          break;
        case '//':
          if (numB === 0) {
            return { result: 'ZeroDivisionError', type: 'error', explanation: 'Cannot divide by zero.' };
          }
          resVal = Math.floor(numA / numB);
          typeName = 'int';
          explanation = `Floor division discards the decimal fraction, rounding down to the nearest integer.`;
          break;
        case '%':
          if (numB === 0) {
            return { result: 'ZeroDivisionError', type: 'error', explanation: 'Cannot divide by zero.' };
          }
          resVal = ((numA % numB) + numB) % numB;
          typeName = 'int';
          explanation = `Modulus returns the remainder of ${numA} divided by ${numB}. Great for odd/even checks!`;
          break;
        case '**':
          resVal = Math.pow(numA, numB);
          typeName = 'int';
          explanation = `${numA} raised to the power of ${numB}. (In Python, ** is exponentiation!)`;
          break;
        case '==':
          resVal = opA === opB ? 'True' : 'False';
          typeName = 'bool';
          explanation = `Checks if ${opA} and ${opB} are identical in value.`;
          break;
        case '!=':
          resVal = opA !== opB ? 'True' : 'False';
          typeName = 'bool';
          explanation = `Checks if ${opA} and ${opB} are NOT equal.`;
          break;
        case '>':
          resVal = numA > numB ? 'True' : 'False';
          typeName = 'bool';
          explanation = `Is ${numA} strictly greater than ${numB}?`;
          break;
        case '<':
          resVal = numA < numB ? 'True' : 'False';
          typeName = 'bool';
          explanation = `Is ${numA} strictly less than ${numB}?`;
          break;
        case 'and': {
          const boolA = opA.toLowerCase() === 'true' || (isNumA && numA !== 0);
          const boolB = opB.toLowerCase() === 'true' || (isNumB && numB !== 0);
          resVal = boolA && boolB ? 'True' : 'False';
          typeName = 'bool';
          explanation = `Logical AND requires BOTH sides to evaluate to True.`;
          break;
        }
        case 'or': {
          const boolA = opA.toLowerCase() === 'true' || (isNumA && numA !== 0);
          const boolB = opB.toLowerCase() === 'true' || (isNumB && numB !== 0);
          resVal = boolA || boolB ? 'True' : 'False';
          typeName = 'bool';
          explanation = `Logical OR requires AT LEAST ONE side to evaluate to True.`;
          break;
        }
        default:
          resVal = 'Unknown';
          typeName = 'unknown';
      }

      return { result: String(resVal), type: typeName, explanation };
    } catch {
      return { result: 'Error', type: 'error', explanation: 'Invalid evaluation.' };
    }
  };

  const opResult = calculateOperator();

  // ----------------------------------------------------
  // Simulator 2: Variable Vault
  // ----------------------------------------------------
  const [vars, setVars] = useState([
    { name: 'player_name', type: 'str', value: '"Kaelen"' },
    { name: 'health_points', type: 'int', value: '100' },
    { name: 'speed_rating', type: 'float', value: '9.85' },
    { name: 'has_crystal', type: 'bool', value: 'True' }
  ]);

  const updateVar = (idx: number, newVal: string, newType: string) => {
    setVars(prev => {
      const copy = [...prev];
      copy[idx] = { ...copy[idx], value: newVal, type: newType };
      return copy;
    });
  };

  // ----------------------------------------------------
  // Simulator 3: Condition Gatekeeper
  // ----------------------------------------------------
  const [playerScore, setPlayerScore] = useState(85);
  const [hasDungeonKey, setHasDungeonKey] = useState(true);

  // ----------------------------------------------------
  // Simulator 4: Loop Stepper
  // ----------------------------------------------------
  const [loopStep, setLoopStep] = useState(0);
  const maxLoopSteps = 5;

  // ----------------------------------------------------
  // Simulator 5: Collection List Lab
  // ----------------------------------------------------
  const [listItems, setListItems] = useState(['"shield"', '"potion"', '"gem"']);
  const [newItemName, setNewItemName] = useState('"ring"');

  // Handle Live Code Run
  const handleRunCode = async () => {
    setRunning(true);
    setOutput(null);
    setHasError(false);
    try {
      const res = await challengeApi.runCode(code);
      if (res.stderr && res.stderr.trim().length > 0) {
        setOutput(res.stderr);
        setHasError(true);
      } else {
        setOutput(res.stdout || 'Program completed with no output.');
        setHasError(false);
      }
    } catch (err: any) {
      setOutput(err.message || 'Execution failed.');
      setHasError(true);
    } finally {
      setRunning(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Topic-Specific Interactive Widget */}
      <div className="glass-panel" style={{ padding: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Sparkles size={22} color="var(--color-accent-gold)" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0 }}>
              Interactive Visual Concept Lab
            </h3>
          </div>
          <span className="badge badge-xp">Hands-on Sandbox</span>
        </div>

        {/* 1. OPERATORS ARENA CALCULATOR */}
        {topicId === 'topic-operators' && (
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '18px' }}>
              Experiment with arithmetic, comparison, and logical operators. Notice how Python treats <code>//</code> versus <code>/</code>, or <code>%</code>!
            </p>

            {/* Quick Presets */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', alignSelf: 'center' }}>Presets:</span>
              <button
                type="button"
                onClick={() => { setOpA('7'); setOpB('2'); setSelectedOp('//'); }}
                style={{ padding: '4px 10px', fontSize: '0.82rem', borderRadius: '6px', background: 'var(--bg-muted)', border: '1px solid var(--border-subtle)', cursor: 'pointer', color: 'var(--text-main)' }}
              >
                Floor Div (7 // 2)
              </button>
              <button
                type="button"
                onClick={() => { setOpA('7'); setOpB('2'); setSelectedOp('/'); }}
                style={{ padding: '4px 10px', fontSize: '0.82rem', borderRadius: '6px', background: 'var(--bg-muted)', border: '1px solid var(--border-subtle)', cursor: 'pointer', color: 'var(--text-main)' }}
              >
                True Div (7 / 2)
              </button>
              <button
                type="button"
                onClick={() => { setOpA('17'); setOpB('5'); setSelectedOp('%'); }}
                style={{ padding: '4px 10px', fontSize: '0.82rem', borderRadius: '6px', background: 'var(--bg-muted)', border: '1px solid var(--border-subtle)', cursor: 'pointer', color: 'var(--text-main)' }}
              >
                Modulus (17 % 5)
              </button>
              <button
                type="button"
                onClick={() => { setOpA('2'); setOpB('8'); setSelectedOp('**'); }}
                style={{ padding: '4px 10px', fontSize: '0.82rem', borderRadius: '6px', background: 'var(--bg-muted)', border: '1px solid var(--border-subtle)', cursor: 'pointer', color: 'var(--text-main)' }}
              >
                Power (2 ** 8)
              </button>
              <button
                type="button"
                onClick={() => { setOpA('🐍'); setOpB('4'); setSelectedOp('*'); }}
                style={{ padding: '4px 10px', fontSize: '0.82rem', borderRadius: '6px', background: 'var(--bg-muted)', border: '1px solid var(--border-subtle)', cursor: 'pointer', color: 'var(--text-main)' }}
              >
                String Multiply
              </button>
              <button
                type="button"
                onClick={() => { setOpA('True'); setOpB('False'); setSelectedOp('and'); }}
                style={{ padding: '4px 10px', fontSize: '0.82rem', borderRadius: '6px', background: 'var(--bg-muted)', border: '1px solid var(--border-subtle)', cursor: 'pointer', color: 'var(--text-main)' }}
              >
                True and False
              </button>
            </div>

            {/* Operator Selection Pad */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '20px' }}>
              {['+', '-', '*', '/', '//', '%', '**', '==', '!=', '>', '<', 'and', 'or'].map(op => (
                <button
                  key={op}
                  type="button"
                  onClick={() => setSelectedOp(op)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '8px',
                    background: selectedOp === op ? 'var(--color-primary)' : 'var(--bg-surface)',
                    color: selectedOp === op ? '#ffffff' : 'var(--text-main)',
                    border: `1px solid ${selectedOp === op ? 'var(--color-primary)' : 'var(--border-subtle)'}`,
                    fontWeight: 700,
                    fontFamily: 'var(--font-code)',
                    fontSize: '1rem',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {op}
                </button>
              ))}
            </div>

            {/* Inputs & Calculation Display */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr auto 1.5fr',
              alignItems: 'center',
              gap: '12px',
              background: 'var(--bg-muted)',
              padding: '20px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)'
            }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                  Operand A:
                </label>
                <input
                  type="text"
                  value={opA}
                  onChange={(e) => setOpA(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-main)',
                    fontFamily: 'var(--font-code)',
                    fontWeight: 700
                  }}
                />
              </div>

              <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-primary)' }}>
                {selectedOp}
              </span>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                  Operand B:
                </label>
                <input
                  type="text"
                  value={opB}
                  onChange={(e) => setOpB(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-main)',
                    fontFamily: 'var(--font-code)',
                    fontWeight: 700
                  }}
                />
              </div>

              <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-muted)' }}>=</span>

              {/* Result Card */}
              <div style={{
                background: 'var(--bg-surface)',
                border: '2px solid var(--color-primary)',
                borderRadius: '8px',
                padding: '12px 16px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--color-primary)', fontFamily: 'var(--font-code)' }}>
                  {opResult.result}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  type: <strong style={{ color: 'var(--color-accent-gold)' }}>{opResult.type}</strong>
                </div>
              </div>
            </div>

            {/* Explanation Box */}
            <div style={{
              marginTop: '16px',
              padding: '12px 18px',
              borderRadius: '8px',
              background: 'rgba(99, 102, 241, 0.08)',
              border: '1px solid rgba(99, 102, 241, 0.2)',
              fontSize: '0.92rem',
              color: 'var(--text-main)'
            }}>
              💡 <strong>Under the Hood:</strong> {opResult.explanation}
            </div>
          </div>
        )}

        {/* 2. VARIABLE VAULT */}
        {topicId === 'topic-variables-types' && (
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '20px' }}>
              Variables act like labeled storage slots in computer memory. Click to inspect and modify them in real time!
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
              {vars.map((v, i) => (
                <div
                  key={v.name}
                  style={{
                    background: 'var(--bg-muted)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    padding: '18px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <span style={{ fontFamily: 'var(--font-code)', fontWeight: 700, color: 'var(--color-primary)' }}>
                      {v.name}
                    </span>
                    <span className="badge" style={{ fontSize: '0.75rem', background: 'rgba(99, 102, 241, 0.15)', color: 'var(--color-primary)' }}>
                      {v.type}
                    </span>
                  </div>
                  <div style={{
                    background: 'var(--bg-surface)',
                    padding: '10px',
                    borderRadius: '6px',
                    fontFamily: 'var(--font-code)',
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    textAlign: 'center',
                    marginBottom: '12px'
                  }}>
                    {v.value}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (v.name === 'health_points') updateVar(i, String(Math.max(0, Number(v.value) - 20)), 'int');
                      if (v.name === 'player_name') updateVar(i, v.value === '"Kaelen"' ? '"Aria"' : '"Kaelen"', 'str');
                      if (v.name === 'has_crystal') updateVar(i, v.value === 'True' ? 'False' : 'True', 'bool');
                      if (v.name === 'speed_rating') updateVar(i, (Number(v.value) + 1.5).toFixed(2), 'float');
                    }}
                    style={{
                      width: '100%',
                      padding: '8px',
                      fontSize: '0.85rem',
                      borderRadius: '6px',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                      cursor: 'pointer',
                      color: 'var(--text-main)',
                      fontWeight: 600
                    }}
                  >
                    🔄 Update Value
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. DECISION GATEKEEPER */}
        {topicId === 'topic-conditions' && (
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '20px' }}>
              Adjust the player stats below to see which conditional branch triggers:
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '8px', fontWeight: 600 }}>
                  Player Score: {playerScore}
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={playerScore}
                  onChange={(e) => setPlayerScore(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '8px', fontWeight: 600 }}>
                  Has Gate Key: {hasDungeonKey ? 'Yes 🗝️' : 'No ❌'}
                </label>
                <button
                  type="button"
                  onClick={() => setHasDungeonKey(!hasDungeonKey)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    background: hasDungeonKey ? 'var(--color-accent-green)' : 'var(--bg-muted)',
                    color: hasDungeonKey ? '#fff' : 'var(--text-main)',
                    border: '1px solid var(--border-subtle)',
                    cursor: 'pointer',
                    fontWeight: 600
                  }}
                >
                  {hasDungeonKey ? 'Has Key (Toggle)' : 'No Key (Toggle)'}
                </button>
              </div>
            </div>

            {/* Branch Highlight View */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{
                padding: '14px 18px',
                borderRadius: '8px',
                background: playerScore >= 90 && hasDungeonKey ? 'rgba(16, 185, 129, 0.15)' : 'var(--bg-muted)',
                border: `2px solid ${playerScore >= 90 && hasDungeonKey ? 'var(--color-accent-green)' : 'transparent'}`,
                color: playerScore >= 90 && hasDungeonKey ? 'var(--color-accent-green)' : 'var(--text-secondary)',
                fontWeight: playerScore >= 90 && hasDungeonKey ? 700 : 400,
                fontFamily: 'var(--font-code)'
              }}>
                {playerScore >= 90 && hasDungeonKey ? '👉 [EXECUTED] ' : '   '}
                if score &gt;= 90 and has_key: print(&quot;Unlocked Grand Vault! 👑&quot;)
              </div>

              <div style={{
                padding: '14px 18px',
                borderRadius: '8px',
                background: (playerScore >= 50 && !(playerScore >= 90 && hasDungeonKey)) ? 'rgba(99, 102, 241, 0.15)' : 'var(--bg-muted)',
                border: `2px solid ${(playerScore >= 50 && !(playerScore >= 90 && hasDungeonKey)) ? 'var(--color-primary)' : 'transparent'}`,
                color: (playerScore >= 50 && !(playerScore >= 90 && hasDungeonKey)) ? 'var(--color-primary)' : 'var(--text-secondary)',
                fontWeight: (playerScore >= 50 && !(playerScore >= 90 && hasDungeonKey)) ? 700 : 400,
                fontFamily: 'var(--font-code)'
              }}>
                {(playerScore >= 50 && !(playerScore >= 90 && hasDungeonKey)) ? '👉 [EXECUTED] ' : '   '}
                elif score &gt;= 50: print(&quot;Welcome to Inner Courtyard ⚔️&quot;)
              </div>

              <div style={{
                padding: '14px 18px',
                borderRadius: '8px',
                background: playerScore < 50 ? 'rgba(239, 68, 68, 0.15)' : 'var(--bg-muted)',
                border: `2px solid ${playerScore < 50 ? 'var(--color-accent-red)' : 'transparent'}`,
                color: playerScore < 50 ? 'var(--color-accent-red)' : 'var(--text-secondary)',
                fontWeight: playerScore < 50 ? 700 : 400,
                fontFamily: 'var(--font-code)'
              }}>
                {playerScore < 50 ? '👉 [EXECUTED] ' : '   '}
                else: print(&quot;Gate is locked. Level up your skills! 💀&quot;)
              </div>
            </div>
          </div>
        )}

        {/* 4. LOOP STEPPER */}
        {topicId === 'topic-loops' && (
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '20px' }}>
              Step through a <code>for i in range(5)</code> loop one cycle at a time:
            </p>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '20px' }}>
              <button
                type="button"
                onClick={() => setLoopStep(prev => (prev < maxLoopSteps ? prev + 1 : 0))}
                className="btn-primary"
                style={{ padding: '8px 18px' }}
              >
                {loopStep < maxLoopSteps ? `Next Step (i = ${loopStep}) ⏭️` : 'Restart Loop 🔄'}
              </button>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Step {loopStep} of {maxLoopSteps}
              </span>
            </div>

            <div style={{
              background: '#11111b',
              padding: '16px 20px',
              borderRadius: '8px',
              color: '#a6e3a1',
              fontFamily: 'var(--font-code)',
              fontSize: '0.95rem'
            }}>
              <div># Running: for i in range(5):</div>
              {Array.from({ length: loopStep }).map((_, idx) => (
                <div key={idx} style={{ marginTop: '6px' }}>
                  Iteration {idx}: i = {idx} | print(&quot;Step {idx}&quot;)
                </div>
              ))}
              {loopStep === maxLoopSteps && (
                <div style={{ marginTop: '10px', color: '#89b4fa' }}>
                  🎉 Loop complete! Exited successfully.
                </div>
              )}
            </div>
          </div>
        )}

        {/* 5. COLLECTION INVENTORY */}
        {topicId === 'topic-collections' && (
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '16px' }}>
              Explore Python list indexing: Notice how 0-based indexing counts forwards, and negative indexing counts from the end!
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
              {listItems.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'var(--bg-muted)',
                    border: '2px solid var(--color-primary)',
                    borderRadius: '8px',
                    padding: '12px 18px',
                    textAlign: 'center',
                    minWidth: '90px'
                  }}
                >
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                    index: [{idx}]
                  </div>
                  <div style={{ fontFamily: 'var(--font-code)', fontWeight: 700, fontSize: '1rem', color: 'var(--color-primary)' }}>
                    {item}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-accent-gold)', marginTop: '4px' }}>
                    neg: [{-listItems.length + idx}]
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setListItems([...listItems, newItemName])}
                style={{ padding: '8px 14px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', cursor: 'pointer', fontWeight: 600, color: 'var(--text-main)' }}
              >
                + append(&quot;ring&quot;)
              </button>
              <button
                type="button"
                onClick={() => setListItems(listItems.slice(0, -1))}
                disabled={listItems.length <= 1}
                style={{ padding: '8px 14px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', cursor: 'pointer', fontWeight: 600, color: 'var(--text-main)' }}
              >
                - pop()
              </button>
            </div>
          </div>
        )}

        {/* 6. FOUNDATIONS / INTRO */}
        {topicId === 'topic-intro-python' && (
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '16px' }}>
              Quick Print Playground: Click any preset to see the immediate console output!
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
              <button
                type="button"
                onClick={() => setCode('print("Hello, World!")\nprint(42)\n')}
                style={{ padding: '6px 12px', borderRadius: '6px', background: 'var(--bg-muted)', border: '1px solid var(--border-subtle)', cursor: 'pointer', color: 'var(--text-main)', fontSize: '0.85rem' }}
              >
                Basic Print
              </button>
              <button
                type="button"
                onClick={() => setCode('print("Python " * 3)\nprint("Level:", 1, "Score:", 100)\n')}
                style={{ padding: '6px 12px', borderRadius: '6px', background: 'var(--bg-muted)', border: '1px solid var(--border-subtle)', cursor: 'pointer', color: 'var(--text-main)', fontSize: '0.85rem' }}
              >
                Multiple Arguments
              </button>
              <button
                type="button"
                onClick={() => setCode('# Doing math inside print:\nprint("15 * 4 =", 15 * 4)\nprint("100 / 4 =", 100 / 4)\n')}
                style={{ padding: '6px 12px', borderRadius: '6px', background: 'var(--bg-muted)', border: '1px solid var(--border-subtle)', cursor: 'pointer', color: 'var(--text-main)', fontSize: '0.85rem' }}
              >
                Math Calculations
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Universal Live Python Playground */}
      <div className="glass-panel" style={{ padding: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Terminal size={20} color="var(--color-primary)" />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: 0 }}>
              Live Python Code Runner
            </h3>
          </div>
          <button
            type="button"
            onClick={() => { setCode(starterCode); setOutput(null); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'transparent',
              border: 'none',
              color: 'var(--text-muted)',
              fontSize: '0.85rem',
              cursor: 'pointer'
            }}
          >
            <RotateCcw size={14} />
            Reset Code
          </button>
        </div>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '16px' }}>
          Tinker directly with the code below! Modify the variables or calculations and click <strong>Run Python Code</strong> to see the real output from our Python sandbox.
        </p>

        {/* Code Editor Area */}
        <div style={{
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          marginBottom: '16px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{
            background: '#181825',
            padding: '8px 16px',
            color: '#a6adc8',
            fontSize: '0.8rem',
            fontFamily: 'var(--font-code)',
            display: 'flex',
            justifyContent: 'space-between'
          }}>
            <span>main.py</span>
            <span>Python 3.14 Sandbox</span>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            rows={10}
            style={{
              width: '100%',
              padding: '16px',
              background: '#1e1e2e',
              color: '#cdd6f4',
              fontFamily: 'var(--font-code)',
              fontSize: '0.95rem',
              lineHeight: 1.6,
              border: 'none',
              outline: 'none',
              resize: 'vertical'
            }}
            spellCheck={false}
          />
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '16px' }}>
          <button
            type="button"
            onClick={handleRunCode}
            disabled={running}
            className="btn-primary"
            style={{ padding: '10px 24px', display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <Play size={16} fill="currentColor" />
            <span>{running ? 'Executing Code...' : 'Run Python Code'}</span>
          </button>
        </div>

        {/* Live Terminal Output */}
        {output !== null && (
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '8px' }}>
              CONSOLE OUTPUT:
            </div>
            <div className="terminal-screen" style={{ color: hasError ? '#f38ba8' : '#a6e3a1' }}>
              {output}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
