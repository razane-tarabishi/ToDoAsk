import { Component, OnInit } from '@angular/core';
import { Task } from '../../models/task.model';
import { Toast } from '../../models/toast.model';
import { Router } from '@angular/router';
@Component({
  selector: 'app-task-archived',
  standalone: false,
  templateUrl: './task-archived.component.html',
  styleUrls: ['./task-archived.component.scss']
})
export class TaskArchivedComponent implements OnInit{
   archivedTasks: Task[] = [];
    showArchived: boolean = true;

          toastQueue: Toast[] = [];
    
          currentToast: Toast | null = null;
    
          showToast: boolean = false;
   
    constructor(private router: Router) {}

    ngOnInit(): void {
    const saved = localStorage.getItem('archivedTasks');
    this.archivedTasks = saved ? JSON.parse(saved) : [];
    console.log("Archived tasks loaded:", this.archivedTasks);
  }

   goToTaskList(){
     this.router.navigate(['/']);
   }

   isOverdue(task: Task): boolean {
  if (!task.dueDate || task.completed) return false;

  const today = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  const todayStr = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;

  return task.dueDate < todayStr;
}

  restoreTask(task: Task) {
    this.archivedTasks = this.archivedTasks.filter(t => t !== task);
    localStorage.setItem('archivedTasks', JSON.stringify(this.archivedTasks));
    
    task.selected = false;

    const activeTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    activeTasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(activeTasks));
    console.log('Task restored:', task);
    this.enqueueToast('Task restored successfully!', 'success');
  }
 
    enqueueToast(message: string, type: 'success' | 'error') {
    this.toastQueue.push({ message, type });
   if (!this.showToast) {
      this.showNextToast();
    }
     }

    
  showNextToast() {
    if (this.toastQueue.length === 0) return;

    this.currentToast = this.toastQueue.shift()!;
    this.showToast = true;

    setTimeout(() => {
      this.showToast = false;
      setTimeout(() => this.showNextToast(), 500); // short delay before next
    }, 3000);
  }


}