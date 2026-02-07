"use client";

import React from 'react';
import { useTension } from '@/contexts/TensionContext';

export default function TensionSlider() {
    const { tension, setTension, accentColor, glowColor } = useTension();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTension(Number(e.target.value));
    };

    return (
        <div className="flex items-center gap-6 w-full max-w-2xl">
            {/* Left Label */}
            <div className="flex flex-col items-end min-w-[100px]">
                <span className="text-sm font-medium text-foreground-muted">Educational</span>
                <span className="text-xs text-foreground-muted/60">Calm & Informative</span>
            </div>

            {/* Slider Container */}
            <div className="flex-1 relative">
                {/* Custom track background */}
                <div className="absolute inset-0 h-2 rounded-full bg-gradient-to-r from-[hsl(210,100%,50%)] via-[hsl(280,100%,50%)] to-[hsl(0,100%,50%)] opacity-30" />

                {/* Slider Input */}
                <input
                    type="range"
                    min="0"
                    max="100"
                    value={tension}
                    onChange={handleChange}
                    className="slider-tension w-full h-2 bg-transparent appearance-none cursor-pointer relative z-10"
                    style={{
                        // @ts-ignore - CSS custom properties
                        '--slider-color': accentColor,
                        '--slider-glow': glowColor,
                    }}
                />

                {/* Tension Value Display */}
                <div className="flex justify-center mt-2">
                    <span
                        className="text-xs font-mono font-bold"
                        style={{ color: accentColor }}
                    >
                        {tension}%
                    </span>
                </div>
            </div>

            {/* Right Label */}
            <div className="flex flex-col items-start min-w-[100px]">
                <span className="text-sm font-medium text-foreground-muted">Viral/Edgy</span>
                <span className="text-xs text-foreground-muted/60">High Impact</span>
            </div>
        </div>
    );
}
