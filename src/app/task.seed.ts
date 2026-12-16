import { localDate, type Task } from './task.model';

export const PROJECTS = ['Platform', 'Design system', 'Developer experience'];
export const PEOPLE = ['Alex Chen', 'Sam Rivera', 'Jamie Park', 'Morgan Lee'];

export function seedTasks(): Task[] {
  return [
    { id: 'DT-101', title: 'Build accessible navigation', description: 'Add keyboard-friendly navigation and visible focus indicators.', project: 'Design system', status: 'In progress', priority: 'High', assignee: 'Alex Chen', due: localDate(1) },
    { id: 'DT-102', title: 'Define task data model', description: 'Document task fields and valid state transitions.', project: 'Platform', status: 'Done', priority: 'Medium', assignee: 'Sam Rivera', due: localDate(-3) },
    { id: 'DT-103', title: 'Add project filters', description: 'Let users narrow tasks by project and priority.', project: 'Platform', status: 'In review', priority: 'Medium', assignee: 'Jamie Park', due: localDate(2) },
    { id: 'DT-104', title: 'Write onboarding guide', description: 'Explain local development and repository conventions.', project: 'Developer experience', status: 'Backlog', priority: 'Low', assignee: 'Morgan Lee', due: localDate(5) },
    { id: 'DT-105', title: 'Audit color contrast', description: 'Review text, controls and interaction states in both themes.', project: 'Design system', status: 'Backlog', priority: 'High', assignee: 'Alex Chen', due: localDate(-1) },
    { id: 'DT-106', title: 'Persist workspace preferences', description: 'Store theme and task data locally.', project: 'Platform', status: 'In progress', priority: 'Medium', assignee: 'Sam Rivera', due: localDate(3) },
    { id: 'DT-107', title: 'Set up repository structure', description: 'Create a clean application structure and initial documentation.', project: 'Developer experience', status: 'Done', priority: 'Low', assignee: 'Morgan Lee', due: localDate(-4) },
    { id: 'DT-108', title: 'Improve empty states', description: 'Provide useful guidance when no tasks match a search.', project: 'Design system', status: 'Backlog', priority: 'Medium', assignee: 'Jamie Park', due: localDate(7) },
  ];
}
