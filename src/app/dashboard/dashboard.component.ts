import { Component, OnInit } from '@angular/core';
import { TaskService, Task } from '../services/task.service';
import { NgxChartsModule } from '@swimlane/ngx-charts';

@Component({
  selector: 'app-dashboard',
  standalone:true,
  imports: [NgxChartsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  taskStats: any[] = [];
  constructor(private taskService: TaskService) { }

  ngOnInit(): void {
    const tasks: Task[] = this.taskService.getTasks();
    const totalTasks = tasks.length;
    const completed = tasks.filter(t => t.status === 'completed').length;
    const pending = tasks.filter(t => t.status === 'pending').length;
    const overdue = tasks.filter(t => t.status === 'overdue').length;

    this.taskStats = [
      { name: 'Total', value: totalTasks },
      { name: 'Completed', value: completed },
      { name: 'Pending', value: pending },
      { name: 'Overdue', value: overdue }
    ];

  }
}
