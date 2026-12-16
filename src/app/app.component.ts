import { Component, computed, inject, signal, viewChild, ElementRef } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskStore } from './task.store';
import { filterTasks, isOverdue, validateDraft, STATUSES, PRIORITIES, type Task, type TaskDraft, type Status, type Priority, type View } from './task.model';
import { PROJECTS, PEOPLE } from './task.seed';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DatePipe, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly store = inject(TaskStore);
  readonly views: View[] = ['Overview', 'Board', 'Tasks'];
  readonly statuses = STATUSES;
  readonly priorities = PRIORITIES;
  readonly projects = PROJECTS;
  readonly people = PEOPLE;
  readonly view = signal<View>('Overview');
  readonly query = signal('');
  readonly project = signal('All');
  readonly priority = signal<Priority | 'All'>('All');
  readonly filtered = computed(() => filterTasks(this.store.tasks(), { query: this.query(), project: this.project(), priority: this.priority() }));
  readonly columns = computed(() => this.statuses.map(status => ({ status, tasks: this.filtered().filter(task => task.status === status) })));
  readonly recent = computed(() => [...this.filtered()].reverse().slice(0, 5));
  readonly projectProgress = computed(() => this.projects.map(name => {
    const tasks = this.store.tasks().filter(task => task.project === name);
    const done = tasks.filter(task => task.status === 'Done').length;
    return { name, total: tasks.length, done, percent: tasks.length ? Math.round(done / tasks.length * 100) : 0 };
  }));
  readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('taskDialog');
  readonly titleInput = viewChild.required<ElementRef<HTMLInputElement>>('titleInput');
  readonly overdue = isOverdue;
  readonly message = signal('');
  editingId: string | null = null;
  draft: TaskDraft = this.emptyDraft();
  error = '';
  private returnFocus: HTMLElement | null = null;

  private emptyDraft(status: Status = 'Backlog'): TaskDraft {
    return { title: '', description: '', project: PROJECTS[0], status, priority: 'Medium', assignee: '', due: '' };
  }
  columnsForAll(status: Status): number { return this.store.tasks().filter(task => task.status === status).length; }
  navigate(view: View): void { this.view.set(view); }
  clearFilters(): void { this.query.set(''); this.project.set('All'); this.priority.set('All'); }
  openTask(task?: Task, status: Status = 'Backlog'): void {
    this.returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    this.editingId = task?.id ?? null;
    this.draft = task ? { title: task.title, description: task.description, project: task.project, status: task.status, priority: task.priority, assignee: task.assignee, due: task.due } : this.emptyDraft(status);
    this.error = '';
    this.dialog().nativeElement.showModal();
    this.titleInput().nativeElement.focus();
  }
  closeTask(): void { this.dialog().nativeElement.close(); }
  restoreFocus(): void { this.returnFocus?.focus(); }
  saveTask(): void {
    this.error = validateDraft(this.draft) ?? '';
    if (this.error) return;
    if (this.editingId) { this.store.update(this.editingId, this.draft); this.message.set('Task updated.'); }
    else { this.store.add(this.draft); this.message.set('Task created.'); }
    this.closeTask();
  }
  moveTask(task: Task, status: Status): void {
    this.store.move(task.id, status);
    this.message.set(`${task.id} moved to ${status}.`);
  }
  deleteTask(): void {
    if (!this.editingId || !window.confirm('Delete this task? This cannot be undone.')) return;
    this.store.remove(this.editingId);
    this.closeTask();
    this.message.set('Task deleted.');
  }
  resetWorkspace(): void {
    if (!window.confirm('Replace all local tasks with the demo data?')) return;
    this.store.reset(); this.clearFilters(); this.message.set('Demo workspace restored.');
  }
  initials(name: string): string { return name ? name.split(' ').map(part => part[0]).slice(0, 2).join('') : '—'; }
  trackDate(value: string): string { return `${value}T12:00:00`; }
}
