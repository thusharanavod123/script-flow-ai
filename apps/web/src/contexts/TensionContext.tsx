"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

interface TensionContextType {
    tension: number;
    setTension: (value: number) => void;
    accentColor: string;
    glowColor: string;
}

const TensionContext = createContext<TensionContextType | undefined>(undefined);

export function TensionProvider({ children }: { children: React.ReactNode }) {
    const [tension, setTension] = useState(50); // Default to middle (50%)
    const [accentColor, setAccentColor] = useState('');
    const [glowColor, setGlowColor] = useState('');

    useEffect(() => {
        // Interpolate HSL color from blue (210°) to red (0°)
        // Blue: hsl(210, 100%, 50%)
        // Red: hsl(0, 100%, 50%)
        const hue = 210 - (tension / 100) * 210; // 210 at 0%, 0 at 100%
        const saturation = 100;
        const lightness = 50;

        const color = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
        const glow = `0 0 ${10 + tension * 0.3}px hsla(${hue}, ${saturation}%, ${lightness}%, 0.6)`;

        setAccentColor(color);
        setGlowColor(glow);

        // Update CSS custom properties for global access
        document.documentElement.style.setProperty('--tension-primary', color);
        document.documentElement.style.setProperty('--tension-glow', glow);
        document.documentElement.style.setProperty('--tension-hue', hue.toString());
    }, [tension]);

    return (
        <TensionContext.Provider value={{ tension, setTension, accentColor, glowColor }}>
            {children}
        </TensionContext.Provider>
    );
}

export function useTension() {
    const context = useContext(TensionContext);
    if (context === undefined) {
        throw new Error('useTension must be used within a TensionProvider');
    }
    return context;
}
