import React, { useEffect, useState } from 'react';
import { ThemeContext, type Theme } from './ThemeContext';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>(() => {
        const saved = localStorage.getItem('devflow_theme');
        return (saved === 'dark' || saved === 'light') ? saved : 'dark';
    });

    useEffect(() => {
        localStorage.setItem('devflow_theme', theme);
        const root = window.document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [theme]);

    const toggleTheme = () => {
        setThemes(prev => prev === 'dark' ? 'light' : 'dark');
    };

    // Fix type error in setter name
    const setThemes = setTheme;

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}
