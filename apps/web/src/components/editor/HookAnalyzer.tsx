"use client";

import React from 'react';
import { useTension } from '@/contexts/TensionContext';

export default function HookAnalyzer() {
    const { tension, accentColor, glowColor } = useTension();

    // Define hook patterns based on tension level
    const getHookPatterns = () => {
        if (tension < 30) {
            return [
                { name: 'Information Gap', description: 'Presents a knowledge deficit', strength: 65 },
                { name: 'Curiosity Loop', description: 'Poses intriguing questions', strength: 70 },
                { name: 'Value Promise', description: 'Offers clear learning outcomes', strength: 80 },
            ];
        } else if (tension < 70) {
            return [
                { name: 'Pattern Interrupt', description: 'Breaks expected narrative flow', strength: 75 },
                { name: 'Social Proof', description: 'Leverages community validation', strength: 82 },
                { name: 'Open Loop', description: 'Creates unresolved tension', strength: 88 },
            ];
        } else {
            return [
                { name: 'FOMO Trigger', description: 'Fear of missing out urgency', strength: 90 },
                { name: 'Controversy Hook', description: 'Challenges conventional wisdom', strength: 95 },
                { name: 'Shock Value', description: 'Unexpected or surprising claim', strength: 92 },
            ];
        }
    };

    const hookPatterns = getHookPatterns();
    const retentionScore = 45 + Math.round(tension * 0.5); // 45-95 range

    return (
        <div className="flex flex-col h-full bg-background-secondary rounded-lg overflow-hidden border border-background-tertiary">
            {/* Analyzer Header */}
            <div className="px-4 py-3 border-b border-background-tertiary">
                <h3 className="text-sm font-semibold text-foreground">Hook Analyzer</h3>
                <p className="text-xs text-foreground-muted mt-1">Psychological impact assessment</p>
            </div>

            {/* Retention Score */}
            <div className="px-6 py-6 border-b border-background-tertiary">
                <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-foreground-muted">Retention Score</span>
                    <span
                        className="text-3xl font-bold"
                        style={{ color: accentColor }}
                    >
                        {retentionScore}
                    </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2 bg-background-tertiary rounded-full overflow-hidden">
                    <div
                        className="h-full transition-all duration-300 rounded-full"
                        style={{
                            width: `${retentionScore}%`,
                            backgroundColor: accentColor,
                            boxShadow: glowColor,
                        }}
                    />
                </div>

                <p className="text-xs text-foreground-muted/60 mt-2">
                    {tension < 30 && '📚 Educational tone - builds trust'}
                    {tension >= 30 && tension < 70 && '⚡ Balanced engagement - versatile'}
                    {tension >= 70 && '🔥 Viral potential - high impact'}
                </p>
            </div>

            {/* Hook Patterns Detected */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
                <h4 className="text-xs font-semibold text-foreground-muted mb-3 uppercase tracking-wide">
                    Detected Patterns
                </h4>

                <div className="space-y-3">
                    {hookPatterns.map((pattern, index) => (
                        <div
                            key={index}
                            className="p-3 rounded-lg bg-background/50 border transition-all hover:scale-[1.02]"
                            style={{
                                borderColor: `${accentColor}20`,
                            }}
                        >
                            <div className="flex items-center justify-between mb-1">
                                <h5 className="text-sm font-semibold text-foreground">{pattern.name}</h5>
                                <span
                                    className="text-xs font-bold"
                                    style={{ color: accentColor }}
                                >
                                    {pattern.strength}%
                                </span>
                            </div>
                            <p className="text-xs text-foreground-muted">{pattern.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Suggestions Footer */}
            <div className="px-6 py-4 border-t border-background-tertiary bg-background/30">
                <h4 className="text-xs font-semibold text-foreground-muted mb-2">💡 AI Suggestion</h4>
                <p className="text-xs text-foreground-muted/80 leading-relaxed">
                    {tension < 30 && 'Consider adding more specific examples or data to strengthen credibility.'}
                    {tension >= 30 && tension < 70 && 'Balance is good! Add personal stories for deeper connection.'}
                    {tension >= 70 && 'High energy detected! Ensure claims are backed to maintain trust.'}
                </p>
            </div>
        </div>
    );
}
