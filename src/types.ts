export type Priority = 'low' | 'med' | 'high';

export interface Task {
    id: number;
    name: string;
    time: number;
    priority: Priority;
    completed: boolean;
    completedAt?: string; // ISO date string
}

export interface Project {
    id: number;
    name: string;
    tasks: Task[];
}

export interface ProjectState {
    projects: Project[];
    activeProjectId: number | null;
}
