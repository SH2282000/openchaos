'use client';

import { AppMode, useTrippin } from '@/context/TrippinContext';
import { useEffect, useState } from 'react';

export function ModeToggle() {
    const { mode, setMode } = useTrippin();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className="fixed top-4 right-4 z-50 w-28 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shadow-lg" />;
    }

    const modes: AppMode[] = ['light', 'dark', 'trippin'];
    const currentIndex = modes.indexOf(mode);

    return (
        <div className="fixed top-4 right-4 z-50 flex items-center p-1 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shadow-lg">
            {/* Sliding Highlight */}
            <div
                className="absolute top-1 left-1 bottom-1 w-8 bg-white dark:bg-zinc-600 rounded-full shadow-sm transition-transform duration-300 ease-in-out"
                style={{
                    transform: `translateX(${currentIndex * 100}%)`,
                }}
            />

            {/* Buttons */}
            {modes.map((m) => (
                <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={`relative z-10 w-8 h-8 flex items-center justify-center rounded-full transition-colors duration-200 ${mode === m
                        ? 'text-zinc-900 dark:text-zinc-100'
                        : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
                        }`}
                    aria-label={`Switch to ${m} mode`}
                    aria-pressed={mode === m}
                >
                    {m === 'light' && (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <circle cx="12" cy="12" r="4" />
                            <path d="M12 2v2" />
                            <path d="M12 20v2" />
                            <path d="m4.93 4.93 1.41 1.41" />
                            <path d="m17.66 17.66 1.41 1.41" />
                            <path d="M2 12h2" />
                            <path d="M20 12h2" />
                            <path d="m6.34 17.66-1.41 1.41" />
                            <path d="m19.07 4.93-1.41 1.41" />
                        </svg>
                    )}
                    {m === 'dark' && (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                        </svg>
                    )}
                    {m === 'trippin' && (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M4.5 9.5a7.5 7.5 0 0 1 15 0v3h-15v-3Z" />
                            <path d="M12 12.5v9" />
                            <path d="M16 16.5a4 4 0 0 0-8 0" />
                        </svg>
                    )}
                </button>
            ))}
        </div>
    );
}
