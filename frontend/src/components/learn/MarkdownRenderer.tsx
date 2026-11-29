'use client';

import React, { useState } from 'react';
import { marked } from 'marked';
import { Copy, Check, Play, BookOpen, Lightbulb, AlertTriangle, Info } from 'lucide-react';

interface MarkdownRendererProps {
  content: string;
  onTryCode?: (codeSnippet: string) => void;
}

export default function MarkdownRenderer({ content, onTryCode }: MarkdownRendererProps) {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  // Configure marked options
  marked.setOptions({
    gfm: true,
    breaks: true
  });

  // Extract code blocks to render them with interactive widgets
  const renderInteractiveContent = () => {
    // Split markdown by python code blocks to render rich interactive code blocks
    const codeBlockRegex = /```(?:python)?\s*([\s\S]*?)```/g;
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let blockIndex = 0;

    while ((match = codeBlockRegex.exec(content)) !== null) {
      // Push markdown text before this code block
      const textBefore = content.substring(lastIndex, match.index);
      if (textBefore.trim()) {
        const rawHtml = marked.parse(textBefore) as string;
        parts.push(
          <div
            key={`text-${lastIndex}`}
            className="markdown-content"
            dangerouslySetInnerHTML={{ __html: rawHtml }}
          />
        );
      }

      // Render interactive code block
      const codeSnippet = match[1].trim();
      const currentIdx = blockIndex;
      parts.push(
        <div key={`code-${currentIdx}`} className="code-block-wrapper">
          <div className="code-block-header">
            <span>🐍 Python</span>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(codeSnippet);
                  setCopiedIdx(currentIdx);
                  setTimeout(() => setCopiedIdx(null), 2000);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: 'none',
                  color: '#cdd6f4',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontSize: '0.75rem',
                  cursor: 'pointer'
                }}
              >
                {copiedIdx === currentIdx ? <Check size={12} color="#a6e3a1" /> : <Copy size={12} />}
                <span>{copiedIdx === currentIdx ? 'Copied!' : 'Copy'}</span>
              </button>

              {onTryCode && (
                <button
                  type="button"
                  onClick={() => onTryCode(codeSnippet)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    background: 'var(--color-primary)',
                    border: 'none',
                    color: '#ffffff',
                    padding: '4px 10px',
                    borderRadius: '4px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  <Play size={12} fill="currentColor" />
                  <span>Try in Lab</span>
                </button>
              )}
            </div>
          </div>
          <pre className="code-block-content">
            <code>{codeSnippet}</code>
          </pre>
        </div>
      );

      lastIndex = match.index + match[0].length;
      blockIndex++;
    }

    // Push any remaining markdown text
    const remainingText = content.substring(lastIndex);
    if (remainingText.trim()) {
      const rawHtml = marked.parse(remainingText) as string;
      parts.push(
        <div
          key={`text-${lastIndex}`}
          className="markdown-content"
          dangerouslySetInnerHTML={{ __html: rawHtml }}
        />
      );
    }

    return parts;
  };

  return (
    <div style={{ width: '100%' }}>
      {renderInteractiveContent()}
    </div>
  );
}
