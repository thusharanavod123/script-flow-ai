"use client";

import React from 'react';
import TextEditor from '@/components/editor/TextEditor';
import HookAnalyzer from '@/components/editor/HookAnalyzer';
import TensionSlider from '@/components/editor/TensionSlider';
import { useTension } from '@/contexts/TensionContext';
import Link from 'next/link';

export default function EditorPage() {
    const { accentColor } = useTension();

    return (
        <div className="min-h-screen bg-gradient-cyber flex flex-col">
            {/* Top Navigation Bar */}
            <nav className="border-b border-background-tertiary bg-background/80 backdrop-blur-sm sticky top-0 z-50">
                <div className="max-w-[1920px] mx-auto px-6 py-4">
                    <div className="flex items-center justify-between gap-6">
                        {/* Logo/Brand */}
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
                                <span className="text-lg">⚡</span>
                            </div>
                            <span className="font-bold text-foreground group-hover:text-neon-cyan transition-colors">
                                Script-Flow AI
                            </span>
                        </Link>

                        {/* Tension Slider - Centered */}
                        <div className="flex-1 flex justify-center">
                            <TensionSlider />
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-3">
                            <button
                                className="px-4 py-2 text-sm font-medium text-foreground-muted hover:text-foreground transition-colors"
                            >
                                Save Draft
                            </button>
                            <button
                                className="px-6 py-2 rounded-lg font-semibold text-background transition-all hover:scale-105"
                                style={{
                                    backgroundColor: accentColor,
                                    boxShadow: `0 0 20px ${accentColor}40`,
                                }}
                            >
                                Export
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Editor Content - Split View */}
            <main className="flex-1 max-w-[1920px] mx-auto w-full p-6">
                <div className="grid lg:grid-cols-2 gap-6 h-[calc(100vh-120px)]">
                    {/* Left Pane - Text Editor */}
                    <div className="h-full">
                        <TextEditor />
                    </div>

                    {/* Right Pane - Hook Analyzer */}
                    <div className="h-full">
                        <HookAnalyzer />
                    </div>
                </div>
            </main>
        </div>
    );
}
