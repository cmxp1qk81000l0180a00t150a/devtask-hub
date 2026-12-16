import { Injectable, computed, effect, signal } from '@angular/core';
import { type Task, type TaskDraft, type Status, getStats, isTask, nextTaskId } from './task.model';
import { seedTasks } from './task.seed';

const STORAGE_KEY = 'devtask-hub.tasks.v1';
const THEME_KEY = 'devtask-hub.theme.v1';

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw !== null) {
      const data: unknown = JSON.parse(raw);
      if (Array.isArray(data) && data.every(isTask) && new Set(data.map(task => task.id)).size === data.length) return data;
    }
  } catch { /* Storage can be unavailable or corrupted. */ }
  return seedTasks();
}

function loadTheme(): 'light' | 'dark' {
  try { return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'; }
  catch { return 'light'; }
}

@Injectable({ providedIn: 'root' })
export class TaskStore {
  private readonly state = signal<Task[]>(loadTasks());
  readonly tasks = this.state.asReadonly();
  readonly stats = computed(() => getStats(this.tasks()));
  readonly theme = signal<'light' | 'dark'>(loadTheme());
  readonly storageWarning = signal(false);
  private sequence = Number(nextTaskId(this.state()).slice(3));

  constructor() {
    effect(() => {
      const tasks = this.tasks();
      const theme = this.theme();
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        localStorage.setItem(THEME_KEY, theme);
        this.storageWarning.set(false);
      } catch { this.storageWarning.set(true); }
      document.documentElement.dataset['theme'] = theme;
    });
  }

  add(draft: TaskDraft): Task {
    const task = { ...draft, title: draft.title.trim(), id: `DT-${this.sequence++}` };
    this.state.update(tasks => [...tasks, task]);
    return task;
  }
  update(id: string, draft: TaskDraft): void {
    this.state.update(tasks => tasks.map(task => task.id === id ? { ...draft, title: draft.title.trim(), id } : task));
  }
  move(id: string, status: Status): void {
    this.state.update(tasks => tasks.map(task => task.id === id ? { ...task, status } : task));
  }
  remove(id: string): void { this.state.update(tasks => tasks.filter(task => task.id !== id)); }
  toggleTheme(): void { this.theme.update(theme => theme === 'light' ? 'dark' : 'light'); }
  reset(): void {
    this.state.set(seedTasks());
    this.sequence = Number(nextTaskId(this.state()).slice(3));
  }
}
