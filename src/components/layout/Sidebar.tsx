import { useState } from 'react';
import { Plus, Sun, Moon, Languages } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { Project } from '../../types';
import { CreateProjectModal } from '../dashboard/CreateProjectModal';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';

interface SidebarProps {
    projects: Project[];
    activeProjectId: number | null;
    onSelectProject: (id: number) => void;
    onCreateProject: (name: string) => void;
}

export function Sidebar({ projects, activeProjectId, onSelectProject, onCreateProject }: SidebarProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { t, language, setLanguage } = useLanguage();
    const { theme, toggleTheme } = useTheme();

    return (
        <>
            <aside className="w-full md:w-72 lg:w-80 bg-[#030712] dark:bg-[#030712] bg-slate-50 border-r border-slate-200 dark:border-white/5 flex flex-col z-30 shrink-0 h-screen sticky top-0 transition-colors duration-300">
                <div className="p-6 md:p-8">
                    <h1 className="text-2xl font-extrabold code-font tracking-tighter text-slate-900 dark:text-white flex items-center gap-2">
                        Dev<span className="text-accent-cyan">Flow</span>
                    </h1>
                    <p className="text-[9px] text-slate-500 uppercase tracking-[0.3em] mt-1 font-bold">{t('subtitle')}</p>
                </div>

                <nav className="flex-1 px-4 py-2 space-y-8 overflow-y-auto">
                    <div>
                        <label className="text-[10px] uppercase text-slate-500 font-black tracking-widest px-4 mb-4 block">{t('projects')}</label>
                        <div className="space-y-1">
                            {projects.map((project) => (
                                <button
                                    key={project.id}
                                    onClick={() => onSelectProject(project.id)}
                                    className={cn(
                                        "w-full flex items-center justify-between p-4 rounded-xl text-left text-sm font-bold transition-all border-l-2",
                                        activeProjectId === project.id
                                            ? "bg-gradient-to-r from-cyan-500/10 to-transparent text-accent-cyan border-accent-cyan"
                                            : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 border-transparent hover:bg-black/5 dark:hover:bg-white/5"
                                    )}
                                >
                                    <span className="truncate">{project.name}</span>
                                    <span className="text-[9px] bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-lg">
                                        {project.tasks.length}
                                    </span>
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="w-full mt-6 group flex items-center justify-center gap-3 p-4 border border-dashed border-slate-300 dark:border-slate-800 rounded-2xl hover:border-accent-cyan/50 hover:bg-accent-cyan/5 transition-all duration-300"
                        >
                            <Plus className="w-4 h-4 text-slate-500 dark:text-slate-400 group-hover:text-accent-cyan" />
                            <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 group-hover:text-accent-cyan">{t('createProject')}</span>
                        </button>
                    </div>
                </nav>

                <div className="p-6 border-t border-slate-200 dark:border-white/5 flex gap-2">
                    <button
                        onClick={toggleTheme}
                        className="flex-1 p-3 rounded-xl bg-slate-200 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-accent-cyan transition-colors flex justify-center"
                    >
                        {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    </button>
                    <button
                        onClick={() => setLanguage(language === 'en' ? 'ua' : 'en')}
                        className="flex-1 p-3 rounded-xl bg-slate-200 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-accent-cyan transition-colors flex items-center justify-center gap-2 font-bold text-xs"
                    >
                        <Languages className="w-4 h-4" />
                        {language.toUpperCase()}
                    </button>
                </div>
            </aside>

            <CreateProjectModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onCreate={onCreateProject}
            />
        </>
    );
}
