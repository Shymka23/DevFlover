import { Trash2, Play, Pause, CheckCircle2, Circle } from 'lucide-react';
import type { Task } from '../../types';
import { useTimer } from '../../hooks/useTimer';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';

interface TaskItemProps {
    task: Task;
    onDelete: (id: number) => void;
    onToggleComplete: (id: number) => void;
}

const priorityColors = {
    high: 'border-red-500',
    med: 'border-amber-500',
    low: 'border-emerald-500',
};

const priorityTextColors = {
    high: 'text-red-500',
    med: 'text-amber-500',
    low: 'text-emerald-500',
};

export function TaskItem({ task, onDelete, onToggleComplete }: TaskItemProps) {
    const { isRunning, toggle, formatTime } = useTimer();
    const { t } = useLanguage();

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ y: -2 }}
            className={cn(
                "glass-card p-6 rounded-[2.5rem] flex flex-col justify-between border-t-4 relative overflow-hidden group min-h-[220px]",
                priorityColors[task.priority],
                task.completed && "opacity-50 grayscale-[0.6]",
                isRunning && !task.completed && "shadow-[0_0_30px_-5px_var(--accent-cyan)] border-accent-cyan ring-1 ring-accent-cyan/50"
            )}
        >
            {isRunning && (
                <div className="absolute inset-0 bg-accent-cyan/5 animate-pulse pointer-events-none" />
            )}

            <div className="flex justify-between items-start mb-4 relative z-10">
                <div className="space-y-1 w-full pr-2">
                    <span className={cn("text-[8px] uppercase font-black tracking-widest", priorityTextColors[task.priority])}>
                        {t(task.priority)}
                    </span>
                    <h4 className="font-bold text-slate-900 dark:text-white text-lg leading-snug break-words line-clamp-2" title={task.name}>
                        {task.name}
                    </h4>
                </div>
                <button
                    onClick={() => onDelete(task.id)}
                    className="text-slate-500 hover:text-red-500 transition-colors p-1 shrink-0"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>

            {/* Pomodoro Module */}
            <div className="bg-slate-100 dark:bg-black/30 rounded-2xl p-3 flex items-center justify-between mb-4 border border-slate-200 dark:border-white/5 relative z-10">
                <div className="flex items-center gap-3">
                    <div className={cn("w-2 h-2 rounded-full", isRunning ? "bg-accent-cyan animate-ping" : "bg-slate-400 dark:bg-slate-700")} />
                    <span className="code-font text-lg font-bold text-slate-900 dark:text-white tracking-widest">
                        {formatTime()}
                    </span>
                </div>
                <button
                    onClick={toggle}
                    disabled={task.completed}
                    className={cn(
                        "p-2 rounded-xl transition-all shadow-lg",
                        isRunning
                            ? "bg-accent-cyan text-slate-950 hover:bg-cyan-300 shadow-cyan-500/20"
                            : "bg-slate-200 dark:bg-slate-800 text-cyan-500 dark:text-cyan-400 hover:bg-slate-300 dark:hover:bg-slate-700 hover:text-cyan-600 dark:hover:text-white shadow-slate-900/5 dark:shadow-black/20"
                    )}
                >
                    {isRunning ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                </button>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-white/5 relative z-10">
                <span className="code-font text-slate-500 font-bold text-xs flex items-center gap-1">
                    {t('estimated')}: <span className="text-slate-900 dark:text-white">{task.time}h</span>
                </span>
                <button
                    onClick={() => onToggleComplete(task.id)}
                    className={cn(
                        "px-4 py-2 rounded-xl text-[9px] font-black tracking-widest transition-all flex items-center gap-2 shadow-lg",
                        task.completed
                            ? "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 shadow-emerald-500/10"
                            : "bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white shadow-slate-900/5 dark:shadow-black/20"
                    )}
                >
                    {task.completed ? (
                        <>{t('resolved')} <CheckCircle2 className="w-3 h-3" /></>
                    ) : (
                        <>{t('resolve')} <Circle className="w-3 h-3" /></>
                    )}
                </button>
            </div>
        </motion.div>
    );
}
