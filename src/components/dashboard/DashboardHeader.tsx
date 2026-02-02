import { Trash2 } from 'lucide-react';
import type { Project } from '../../types';
import { PriorityChart } from './PriorityChart';
import { useLanguage } from '../../contexts/LanguageContext';

interface DashboardHeaderProps {
    project: Project;
    onDeleteProject: (id: number) => void;
}

export function DashboardHeader({ project, onDeleteProject }: DashboardHeaderProps) {
    const completedCount = project.tasks.filter(t => t.completed).length;
    const { t } = useLanguage();

    return (
        <header className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start mb-8">
            <div className="xl:col-span-2 space-y-4">
                <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 rounded-md text-[9px] font-black bg-cyan-100 dark:bg-cyan-500/10 text-cyan-700 dark:text-accent-cyan border border-cyan-200 dark:border-cyan-500/20 uppercase tracking-[0.2em]">
                        {t('activeWorkspace')}
                    </span>
                    <button
                        onClick={() => onDeleteProject(project.id)}
                        className="text-slate-600 hover:text-red-500 transition-colors p-1"
                        title="Delete Project"
                    >
                        <Trash2 className="w-5 h-5" />
                    </button>
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white tracking-tight break-words">
                    {project.name}
                </h2>
                <div className="flex flex-wrap gap-4 text-slate-500 text-sm code-font">
                    <span>{t('tasks')}: <span className="text-slate-900 dark:text-white font-bold">{project.tasks.length}</span></span>
                    <span>{t('done')}: <span className="text-accent-cyan font-bold">{completedCount}</span></span>
                </div>
            </div>

            <PriorityChart tasks={project.tasks} />
        </header>
    );
}
