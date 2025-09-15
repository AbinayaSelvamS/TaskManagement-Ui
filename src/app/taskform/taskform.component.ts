import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { Task, TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule,MatNativeDateModule,MatDatepickerModule],
  templateUrl: './taskform.component.html',
  styleUrls: ['./taskform.component.css']
})
export class TaskformComponent {

  form: FormGroup;   
  constructor(private fb: FormBuilder, private taskService: TaskService) {
    //  now initialize it here
    this.form = this.fb.group({
      // title: ['', Validators.required],
      // description: [''],
      // dueDate: [''],
      // completed: [false]
    });
  }

  // onSubmit(): void {
  //   if (this.form.valid) {
  //     //  your Task model might need id, status, assignedTo
  //     const task: Task = {
  //       ...this.form.value,
  //       id: Date.now(),            // temporary id
  //       status: 'pending',         // default
  //       assignedTo: 'Unassigned'   // default
  //     } as Task;

  //     //this.taskService.addTask(task);
  //     this.form.reset();
  //   }
  // }
}
