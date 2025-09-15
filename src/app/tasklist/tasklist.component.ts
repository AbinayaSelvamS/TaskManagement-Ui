// tasklist.component.ts
import { Component, OnInit } from '@angular/core';
import { TaskService } from '../services/task.service';
import { Task } from '../services/task.service';
import { TaskCardComponent } from '../task-card/task-card.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tasklist',
  standalone:true,
  imports:[TaskCardComponent,FormsModule,CommonModule],
  templateUrl: './tasklist.component.html',
  styleUrls: ['./tasklist.component.css']
})
export class TasklistComponent implements OnInit {
   tasks: Task[] = [];
  filteredTasks: Task[] = [];
  paginatedTasks: Task[] = [];

  // filters
  selectedUser: string = '';
  selectedStatus: string = '';
  selectedProject: string = '';
  searchKeyword: string = '';

  // unique values for dropdowns
  users: string[] = [];
  statuses: string[] = ['completed', 'pending', 'overdue'];
  projects: string[] = [];

  // pagination
  currentPage: number = 1;
  pageSize: number = 5;
  totalPages: number = 1;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.tasks = this.taskService.getTasks();

    // extract unique users and projects
    this.users = Array.from(new Set(this.tasks.map(t => t.assignedTo)));
    this.projects = Array.from(new Set(this.tasks.map(t => t.project)));

    this.applyFilters();
  }

  applyFilters() {
    this.filteredTasks = this.tasks.filter(task =>
      (this.selectedUser ? task.assignedTo === this.selectedUser : true) &&
      (this.selectedStatus ? task.status === this.selectedStatus : true) &&
      (this.selectedProject ? task.project === this.selectedProject : true) &&
      (this.searchKeyword ? task.title.toLowerCase().includes(this.searchKeyword.toLowerCase()) : true)
    );

    this.totalPages = Math.ceil(this.filteredTasks.length / this.pageSize);
    this.currentPage = 1; // reset to first page when filters applied
    this.setPaginatedTasks();
  }

  setPaginatedTasks() {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.paginatedTasks = this.filteredTasks.slice(start, end);
  }

  changePage(page: number) {
    if (page > 0 && page <= this.totalPages) {
      this.currentPage = page;
      this.setPaginatedTasks();
    }
  }
}
