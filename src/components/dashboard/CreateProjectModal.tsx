import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface CreateProjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCreate: (name: string) => void;
}

export function CreateProjectModal({ isOpen, onClose, onCreate }: CreateProjectModalProps) {
    const [name, setName] = useState('');
    const { t } = useLanguage();

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim()) {
            onCreate(name.trim());
            setName('');
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-xl z-50 flex items-center justify-center p-4">
            <div className="glass-card w-full max-w-md p-10 rounded-[3rem] relative animate-in fade-in zoom-in duration-200">
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 text-slate-500 hover:text-white dark:hover:text-white hover:text-slate-900 transition-colors"
                >
                    <X className="w-6 h-6" />
                </button>

                <h3 className="text-2xl font-black mb-6 text-slate-900 dark:text-white">{t('newProject')}</h3>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t('projectPlaceholder')}
                        autoFocus
                        className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-2xl p-5 text-slate-900 dark:text-white mb-8 focus:outline-none focus:border-accent-cyan transition-colors"
                    />

                    <div className="flex gap-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 bg-slate-200 dark:bg-slate-800 py-5 rounded-2xl font-black text-xs uppercase tracking-widest text-slate-500 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
                        >
                            {t('cancel')}
                        </button>
                        <button
                            type="submit"
                            disabled={!name.trim()}
                            className="flex-1 bg-accent-cyan text-slate-950 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-cyan-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {t('create')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
