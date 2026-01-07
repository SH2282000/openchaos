'use client';

import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export type AppMode = 'light' | 'trippin' | 'dark';

interface TrippinContextType {
    mode: AppMode;
    setMode: (mode: AppMode) => void;
    toggleMode: () => void;
    isTrippin: boolean;
}

const TrippinContext = createContext<TrippinContextType | undefined>(undefined);

export const TrippinProvider = ({ children }: { children: ReactNode }) => {
    const [mode, setModeState] = useState<AppMode>('light');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const stored = localStorage.getItem("theme");
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const initialMode = (stored as AppMode) || (prefersDark ? 'dark' : 'light');
        setModeState(initialMode);
    }, []);

    const setMode = (newMode: AppMode) => {
        setModeState(newMode);
        localStorage.setItem("theme", newMode);

        if (newMode === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
            document.documentElement.classList.remove('dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            document.documentElement.classList.add('dark');
        }
    };

    const toggleMode = () => {
        setModeState((current) => {
            if (current === 'light') return 'dark';
            if (current === 'dark') return 'trippin';
            return 'light';
        });
    };

    useEffect(() => {
        if (!mounted) return;
        setMode(mode);
    }, [mode, mounted]);

    const isTrippin = mode === 'trippin';

    return (
        <TrippinContext.Provider value={{ mode, setMode, toggleMode, isTrippin }}>
            {children}
        </TrippinContext.Provider>
    );
};

export const useTrippin = () => {
    const context = useContext(TrippinContext);
    if (context === undefined) {
        throw new Error('useTrippin must be used within a TrippinProvider');
    }
    return context;
};
