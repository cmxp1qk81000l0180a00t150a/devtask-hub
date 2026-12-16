export const STATUSES = ['Backlog', 'In progress', 'In review', 'Done'] as const;
export const PRIORITIES = ['Low', 'Medium', 'High'] as const;
export type Status = typeof STATUSES[number];
export type Priority = typeof PRIORITIES[number];
export type View = 'Overview' | 'Board' | 'Tasks';

export interface Task {
  id: string;
  title: string;
  description: string;
  project: string;
  status: Status;
  priority: Priority;
  assignee: string;
  due: string;
}
export type TaskDraft = Omit<Task, 'id'>;
export interface Filters {
  query: string;
  project: string;
  priority: Priority | 'All';
}

export function filterTasks(tasks: readonly Task[], filters: Filters): Task[] {
  const query = filters.query.trim().toLowerCase();
  return tasks.filter(task =>
    (!query || [task.title, task.description, task.assignee, task.project, task.id].some(value => value.toLowerCase().includes(query))) &&
    (filters.project === 'All' || filters.project === task.project) &&
    (filters.priority === 'All' || filters.priority === task.priority)
  );
}

export function getStats(tasks: readonly Task[]) {
  const done = tasks.filter(task => task.status === 'Done').length;
  return {
    total: tasks.length,
    active: tasks.filter(task => task.status === 'In progress' || task.status === 'In review').length,
    done,
    high: tasks.filter(task => task.priority === 'High' && task.status !== 'Done').length,
    completion: tasks.length ? Math.round(done / tasks.length * 100) : 0,
  };
}

export function nextTaskId(tasks: readonly Task[]): string {
  const max = tasks.reduce((value, task) => {
    const match = /^DT-(\d+)$/.exec(task.id);
    return match ? Math.max(value, Number(match[1])) : value;
  }, 100);
  return `DT-${max + 1}`;
}

export function validateDraft(draft: TaskDraft): string | null {
  if (!draft.title.trim()) return 'Enter a task title.';
  if (draft.title.trim().length > 100) return 'Use 100 characters or fewer for the title.';
  if (!draft.project.trim()) return 'Choose a project.';
  if (!STATUSES.includes(draft.status) || !PRIORITIES.includes(draft.priority)) return 'Choose a valid status and priority.';
  if (draft.due) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(draft.due)) return 'Choose a valid due date.';
    const date = new Date(`${draft.due}T00:00:00Z`);
    if (Number.isNaN(date.valueOf()) || date.toISOString().slice(0, 10) !== draft.due) return 'Choose a valid due date.';
  }
  return null;
}

export function localDate(offset = 0): string {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function isOverdue(task: Task, today = localDate()): boolean {
  return task.status !== 'Done' && Boolean(task.due) && task.due < today;
}

export function isTask(value: unknown): value is Task {
  if (!value || typeof value !== 'object') return false;
  const item = value as Record<string, unknown>;
  return ['id', 'title', 'description', 'project', 'assignee', 'due'].every(key => typeof item[key] === 'string') &&
    STATUSES.includes(item['status'] as Status) && PRIORITIES.includes(item['priority'] as Priority);
}
