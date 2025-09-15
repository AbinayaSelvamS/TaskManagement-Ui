import { Injectable } from '@angular/core';

export interface Task {
  id: number;
  title: string;
  status: 'completed' | 'pending' | 'overdue';
  assignedTo: string;
  project: string;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  tasks: Task[] = [
    { id: 1, title: 'UI Design', status: 'completed', assignedTo: 'User A', project: 'Project X' },
    { id: 2, title: 'API Integration', status: 'pending', assignedTo: 'User B', project: 'Project Y' },
    { id: 3, title: 'Bug Fixes', status: 'overdue', assignedTo: 'User A', project: 'Project X' },
  ];

  getTasks() {
    return this.tasks;
  }
}


