"use client";

import React, { useState } from 'react';
import { useTension } from '@/contexts/TensionContext';

export default function TextEditor() {
    const { accentColor } = useTension();
    const [content, setContent] = useState('');
    const [wordCount, setWordCount] = useState(0);
    const [charCount, setCharCount] = useState(0);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const text = e.target.value;
        setContent(text);

        // Calculate word count (split by whitespace, filter empty)
        const words = text.trim().split(/\s+/).filter(word => word.length > 0);
        setWordCount(words.length);

        // Character count
        setCharCount(text.length);
    };

    return (
        <div className="flex flex-col h-full bg-background-secondary rounded-lg overflow-hidden border border-background-tertiary">
            {/* Editor Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-background-tertiary">
                <h3 className="text-sm font-semibold text-foreground">Script Editor</h3>
                <div className="flex gap-4 text-xs text-foreground-muted">
                    <span>Words: <span className="font-mono font-bold" style={{ color: accentColor }}>{wordCount}</span></span>
                    <span>Characters: <span className="font-mono font-bold" style={{ color: accentColor }}>{charCount}</span></span>
                </div>
            </div>

            {/* Editor Content */}
            <textarea
                value={content}
                onChange={handleChange}
                placeholder="Start writing your script here...

Try writing opening hooks like:
• 'What if I told you...'
• 'Here's the problem nobody talks about...'
• 'Watch this before it's too late...'"
                className="flex-1 w-full p-6 bg-transparent text-foreground placeholder:text-foreground-muted/40 resize-none focus:outline-none font-mono text-sm leading-relaxed"
                style={{
                    caretColor: accentColor,
                }}
            />

            {/* Footer Hint */}
            <div className="px-4 py-2 border-t border-background-tertiary">
                <p className="text-xs text-foreground-muted/60">
                    💡 Tip: Use the Tension Slider to analyze your content's emotional impact
                </p>
            </div>
        </div>
    );
}
