import React, { useState } from 'react';
import type { Priority } from '../../types';
import { Plus } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface AddTaskFormProps {
    onAdd: (name: string, time: number, priority: Priority) => void;
}

export function AddTaskForm({ onAdd }: AddTaskFormProps) {
    const [name, setName] = useState('');
    const [time, setTime] = useState<string>('1');
    const [priority, setPriority] = useState<Priority>('med');
    const { t } = useLanguage();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim() && time) {
            onAdd(name.trim(), parseFloat(time), priority);
            setName('');
            setTime('1');
            setPriority('med');
        }
    };

    return (
        <div className="glass-card p-8 rounded-[2.5rem] sticky top-8">
            <h3 className="text-lg font-bold mb-8 flex items-center gap-3 text-slate-900 dark:text-white">
                <span className="w-2.5 h-2.5 bg-accent-cyan rounded-full animate-pulse shadow-[0_0_10px_var(--accent-cyan)]"></span>
                {t('newTask')}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t('whatToDo')}
                    className="w-full bg-slate-100 dark:bg-black/30 border border-slate-200 dark:border-white/5 rounded-2xl p-4 focus:outline-none focus:border-accent-cyan text-sm text-slate-900 dark:text-white transition-colors"
                />
                <div className="grid grid-cols-2 gap-4">
                    <input
                        type="number"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        step="0.5"
                        min="0.5"
                        className="w-full bg-slate-100 dark:bg-black/30 border border-slate-200 dark:border-white/5 rounded-2xl p-4 focus:outline-none focus:border-accent-cyan text-sm code-font text-slate-900 dark:text-white transition-colors"
                    />
                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value as Priority)}
                        className="w-full bg-slate-100 dark:bg-black/30 border border-slate-200 dark:border-white/5 rounded-2xl p-4 focus:outline-none focus:border-accent-cyan text-sm font-bold text-slate-900 dark:text-white transition-colors appearance-none cursor-pointer"
                    >
                        <option value="low">{t('low')}</option>
                        <option value="med">{t('med')}</option>
                        <option value="high">{t('high')}</option>
                    </select>
                </div>
                <button
                    type="submit"
                    disabled={!name.trim()}
                    className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black py-5 rounded-2xl transition-all shadow-xl shadow-cyan-500/20 uppercase text-[10px] tracking-widest disabled:opacity-50 disabled:cursor-not-allowed group flex items-center justify-center gap-2"
                >
                    <Plus className="w-4 h-4" />
                    {t('addTask')}
                </button>
            </form>
        </div>
    );
}
