
import { Sidebar } from './components/layout/Sidebar';
import { DashboardHeader } from './components/dashboard/DashboardHeader';
import { AddTaskForm } from './components/tasks/AddTaskForm';
import { TaskItem } from './components/tasks/TaskItem';
import { ActivityHeatmap } from './components/dashboard/ActivityHeatmap';

import { usePersistedState } from './hooks/usePersistedState';
import type { Project, Task, Priority } from './types';
import { AnimatePresence, motion } from 'framer-motion';
import { Rocket } from 'lucide-react';

// Default initial state
const INITIAL_PROJECTS: Project[] = [
  {
    id: 1,
    name: 'My First Project',
    tasks: []
  }
];

function App() {
  const [projects, setProjects] = usePersistedState<Project[]>('devflow_v3_projects', INITIAL_PROJECTS);
  const [activeProjectId, setActiveProjectId] = usePersistedState<number | null>('devflow_v3_active_id', 1);

  const activeProject = projects.find(p => p.id === activeProjectId);

  // Handlers
  const handleCreateProject = (name: string) => {
    const newProject: Project = {
      id: Date.now(),
      name,
      tasks: []
    };
    setProjects([...projects, newProject]);
    setActiveProjectId(newProject.id);
  };

  const deleteProject = (id: number) => {
    if (confirm('Are you sure you want to delete this project?')) {
      const newProjects = projects.filter(p => p.id !== id);
      setProjects(newProjects);
      setActiveProjectId(newProjects.length > 0 ? newProjects[0].id : null);
    }
  };

  const addTask = (name: string, time: number, priority: Priority) => {
    if (!activeProjectId) return;
    const newTask: Task = {
      id: Date.now(),
      name,
      time,
      priority,
      completed: false
    };

    setProjects(projects.map(p =>
      p.id === activeProjectId
        ? { ...p, tasks: [newTask, ...p.tasks] }
        : p
    ));
  };

  const deleteTask = (taskId: number) => {
    if (!activeProjectId) return;
    setProjects(projects.map(p =>
      p.id === activeProjectId
        ? { ...p, tasks: p.tasks.filter(t => t.id !== taskId) }
        : p
    ));
  };

  const toggleTask = (taskId: number) => {
    if (!activeProjectId) return;
    setProjects(projects.map(p =>
      p.id === activeProjectId
        ? {
          ...p,
          tasks: p.tasks.map(t =>
            t.id === taskId
              ? { ...t, completed: !t.completed, completedAt: !t.completed ? new Date().toISOString() : undefined }
              : t
          )
        }
        : p
    ));
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[hsl(var(--bg-primary))] text-[hsl(var(--text-primary))] font-inter selection:bg-accent-cyan/30 transition-colors duration-300">
      <Sidebar
        projects={projects}
        activeProjectId={activeProjectId}
        onSelectProject={setActiveProjectId}
        onCreateProject={handleCreateProject}
      />

      <main className="flex-1 min-w-0 overflow-y-auto h-screen relative">
        <div className="w-full max-w-[1400px] mx-auto p-4 md:p-8 lg:p-12">
          {activeProject ? (
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <DashboardHeader
                project={activeProject}
                onDeleteProject={deleteProject}
              />

              <div className="mb-8">
                <ActivityHeatmap tasks={activeProject.tasks} />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Form Column */}
                <div className="lg:col-span-4 xl:col-span-3">
                  <AddTaskForm onAdd={addTask} />
                </div>

                {/* Tasks Column */}
                <div className="lg:col-span-8 xl:col-span-9">
                  <AnimatePresence mode="popLayout">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                      {activeProject.tasks.map(task => (
                        <TaskItem
                          key={task.id}
                          task={task}
                          onDelete={deleteTask}
                          onToggleComplete={toggleTask}
                        />
                      ))}
                    </div>
                  </AnimatePresence>

                  {activeProject.tasks.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 text-slate-600 border border-dashed border-white/5 rounded-3xl mt-4">
                      <Rocket className="w-12 h-12 mb-4 opacity-50" />
                      <p className="text-sm font-bold uppercase tracking-widest">No tasks yet</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full min-h-[50vh] text-center">
              <h2 className="text-4xl font-black mb-6 text-white">Welcome to DevFlow Pro</h2>
              <p className="text-slate-400 mb-8 max-w-md">Creates workspaces, track tasks, and boost your engineering productivity.</p>
              <Sidebar
                projects={projects}
                activeProjectId={null}
                onSelectProject={setActiveProjectId}
                onCreateProject={handleCreateProject}
              />
              {/* Note: Reusing sidebar logic for the "Create First Project" button feels weird, let's just show a button that opens the modal state in parent if feasible, or just rely on sidebar. 
                  Actually, if no project is active, sidebar is still there. 
                  Users can just click "+ Create Project" in sidebar. 
               */}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
