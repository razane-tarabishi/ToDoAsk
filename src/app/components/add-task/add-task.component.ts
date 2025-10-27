import { Component,EventEmitter,Output} from '@angular/core';
import { Task } from '../../models/task.model';
import { Toast } from '../../models/toast.model';

@Component({
  selector: 'app-add-task',
  standalone:false,
  templateUrl: './add-task.component.html',
  styleUrls: ['./add-task.component.scss']
})
export class AddTaskComponent {

  title: string = '';

  description: string = '';
  
  dueDate: string = '';

  priority: 'high' | 'medium' | 'low' = 'medium';

  titleError: boolean = false;

  descriptionError: boolean = false;
  
  dateError: boolean = false;

  @Output() taskAdded = new EventEmitter<Task>();

  toastQueue: Toast[] = [];
  currentToast: Toast | null = null;
  showToast: boolean = false;

  onSubmit() {
  this.titleError = !this.title.trim();
  this.descriptionError = !this.description.trim();
  this.dateError = !this.dueDate.trim();

  if (this.titleError || this.descriptionError || this.dateError) {
  this.enqueueToast('Failed to add task! Please fill required fields.', 'error');
    return;
  }



    const newTask: Task = {
    id: Date.now(),
    title: this.title,
    description: this.description,
    completed: false,
    dueDate: this.dueDate || undefined,
    priority: this.priority
    }; 

   this.taskAdded.emit(newTask);
   this.enqueueToast('Task added successfully!', 'success');

    this.title = '';
    this.description = '';
    this.dueDate = '';
    this.priority = 'medium';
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



