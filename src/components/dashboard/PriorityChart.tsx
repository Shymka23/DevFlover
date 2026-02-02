import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import type { Task } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';

ChartJS.register(ArcElement, Tooltip, Legend);

interface PriorityChartProps {
    tasks: Task[];
}

export function PriorityChart({ tasks }: PriorityChartProps) {
    const { t } = useLanguage();
    const { theme } = useTheme();

    const stats = {
        high: tasks.filter(t => t.priority === 'high').reduce((acc, t) => acc + t.time, 0),
        med: tasks.filter(t => t.priority === 'med').reduce((acc, t) => acc + t.time, 0),
        low: tasks.filter(t => t.priority === 'low').reduce((acc, t) => acc + t.time, 0),
    };

    const data = {
        labels: [t('high'), t('med'), t('low')],
        datasets: [
            {
                data: [stats.high, stats.med, stats.low],
                backgroundColor: ['#ef4444', '#f59e0b', '#10b981'],
                borderWidth: 0,
                hoverOffset: 4,
            },
        ],
    };

    const options = {
        cutout: '75%',
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: theme === 'dark' ? 'rgba(15, 23, 42, 0.9)' : 'rgba(255, 255, 255, 0.9)',
                titleColor: theme === 'dark' ? '#fff' : '#0f172a',
                bodyColor: theme === 'dark' ? '#fff' : '#0f172a',
                bodyFont: { family: 'Inter' },
                padding: 12,
                cornerRadius: 8,
                borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                borderWidth: 1,
            }
        },
        maintainAspectRatio: false,
    };

    return (
        <div className="glass-card p-6 rounded-[2.5rem] border-white/5 flex items-center gap-6">
            <div className="w-32 h-32 shrink-0 relative">
                <Doughnut data={data} options={options} />
            </div>
            <div className="space-y-4 flex-1">
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">{t('timeDist')}</p>
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[10px] code-font">
                        <div className="w-2 h-2 rounded-full bg-red-500 shadow-lg shadow-red-500/20"></div>
                        <span className="text-slate-400 uppercase w-8">{t('high')}:</span>
                        <span className="text-slate-900 dark:text-white font-bold">{stats.high}h</span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] code-font">
                        <div className="w-2 h-2 rounded-full bg-amber-500 shadow-lg shadow-amber-500/20"></div>
                        <span className="text-slate-400 uppercase w-8">{t('med')}:</span>
                        <span className="text-slate-900 dark:text-white font-bold">{stats.med}h</span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] code-font">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/20"></div>
                        <span className="text-slate-400 uppercase w-8">{t('low')}:</span>
                        <span className="text-slate-900 dark:text-white font-bold">{stats.low}h</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
