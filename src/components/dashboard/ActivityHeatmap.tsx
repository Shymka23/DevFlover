import { useMemo } from 'react';
import type { Task } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';
import { cn } from '../../lib/utils';
import { Tooltip } from 'react-tooltip';

interface ActivityHeatmapProps {
    tasks: Task[];
}

export function ActivityHeatmap({ tasks }: ActivityHeatmapProps) {
    const { t } = useLanguage();

    // Generate last 365 days
    const days = useMemo(() => {
        const today = new Date();
        const result = [];
        for (let i = 364; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(d.getDate() - i);
            result.push(d);
        }
        return result;
    }, []);

    // Map tasks to dates
    const activityMap = useMemo(() => {
        const map = new Map<string, number>();
        tasks.forEach(task => {
            if (task.completed && task.completedAt) {
                const dateKey = new Date(task.completedAt).toISOString().split('T')[0];
                map.set(dateKey, (map.get(dateKey) || 0) + 1);
            }
        });
        return map;
    }, [tasks]);

    // Group by weeks
    const weeks = useMemo(() => {
        const weekData: Date[][] = [];
        let currentWeek: Date[] = [];

        days.forEach((day) => {
            if (currentWeek.length === 7) {
                weekData.push(currentWeek);
                currentWeek = [];
            }
            currentWeek.push(day);
        });
        if (currentWeek.length > 0) weekData.push(currentWeek);
        return weekData;
    }, [days]);

    const getIntensityClass = (count: number) => {
        if (count === 0) return "bg-slate-200 dark:bg-slate-800/50";
        if (count <= 2) return "bg-emerald-500/40";
        if (count <= 4) return "bg-emerald-500/70";
        return "bg-emerald-500";
    };

    return (
        <div className="glass-card p-6 rounded-[2.5rem] overflow-x-auto">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                {t('activityLog')}
            </h3>
            <div className="flex gap-1 min-w-max">
                {weeks.map((week, wIndex) => (
                    <div key={wIndex} className="flex flex-col gap-1">
                        {week.map((day) => {
                            const dateStr = day.toISOString().split('T')[0];
                            const count = activityMap.get(dateStr) || 0;
                            return (
                                <div
                                    key={dateStr}
                                    data-tooltip-id="activity-tooltip"
                                    data-tooltip-content={`${dateStr}: ${count} ${t('tasks')}`}
                                    className={cn(
                                        "w-3 h-3 rounded-[2px] transition-colors hover:ring-1 ring-emerald-400 cursor-pointer",
                                        getIntensityClass(count)
                                    )}
                                />
                            );
                        })}
                    </div>
                ))}
            </div>
            <Tooltip id="activity-tooltip" className="z-50 !bg-slate-900 !text-white !rounded-lg !text-xs !font-mono" />
            <div className="flex items-center gap-2 mt-4 text-[10px] text-slate-500 font-medium justify-end">
                <span>{t('less')}</span>
                <div className="w-3 h-3 rounded-[2px] bg-slate-200 dark:bg-slate-800/50"></div>
                <div className="w-3 h-3 rounded-[2px] bg-emerald-500/40"></div>
                <div className="w-3 h-3 rounded-[2px] bg-emerald-500/70"></div>
                <div className="w-3 h-3 rounded-[2px] bg-emerald-500"></div>
                <span>{t('more')}</span>
            </div>
        </div>
    );
}
