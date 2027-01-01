import React, { useEffect, useState } from 'react';
import { translations, type Language } from '../i18n/translations';
import { LanguageContext } from './LanguageContext';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguage] = useState<Language>(() => {
        const saved = localStorage.getItem('devflow_lang');
        return (saved === 'en' || saved === 'ua') ? saved : 'en';
    });

    useEffect(() => {
        localStorage.setItem('devflow_lang', language);
    }, [language]);

    const t = (key: keyof typeof translations['en']) => {
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}
