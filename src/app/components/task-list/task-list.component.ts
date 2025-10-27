import { Component , OnInit} from '@angular/core';
import { FormBuilder,FormGroup,Validators } from '@angular/forms';
import { Task } from '../../models/task.model';
import { Toast } from '../../models/toast.model';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { fade, slide } from '../../animations'; 
import { Router } from '@angular/router';
@Component({
  selector: 'app-task-list',
  standalone:false,
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss'],
  animations: [fade, slide]
})
export class TaskListComponent implements OnInit{
     
      tasks: Task[] = [];
      
      archivedTasks: Task[] = [];
      
      showArchived = false;

      editForm!: FormGroup;

      editingIndex: number | null = null;

      selectedFilter: 'all' | 'completed' | 'pending' = 'all';

      darkMode = false; 

      showDeleteModal = false;

      taskToDeleteIndex: number | null = null;

      toastQueue: Toast[] = [];

      currentToast: Toast | null = null;

      showToast: boolean = false;

      searchKeyword: string = '';

      sortField: 'date' | 'priority' | 'status' | null = null;

      sortDir: 'asc' | 'desc' = 'asc';  


      addTask(newTask: Task) {
      newTask.searchKeyword = (newTask.title + ' ' + (newTask.description || ''));
      newTask.selected = false;
      this.tasks.unshift(newTask);
      console.log(newTask);
      this.saveTasksToLocalStorage();
      }

  //onDelete(index: number) {
  // if (confirm('Are you sure you want to delete this task?')) {
  // this.tasks.splice(index, 1);
  //   this.saveTasksToLocalStorage();
  //  }
  //}
   



onDelete(index: number) {
  this.taskToDeleteIndex = index;
  this.showDeleteModal = true;
}

closeModal() {
  this.showDeleteModal = false;
  this.taskToDeleteIndex = null;
}

confirmDelete() {
  if (this.taskToDeleteIndex !== null) {
    this.tasks.splice(this.taskToDeleteIndex, 1);
    this.saveTasksToLocalStorage();
    this.closeModal();
  }
}


  constructor(private fb: FormBuilder, private router: Router) {
    this.editForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      dueDate: [''],
      priority: ['medium']
    });
  }

  isModalOpen = false;

onEdit(index: number) {
  this.editingIndex = index;
 // this.editForm.patchValue(this.tasks[index]);
   this.editForm.patchValue({
    title: this.tasks[index].title,
    description: this.tasks[index].description,
    dueDate: this.tasks[index].dueDate || '',
    priority: this.tasks[index].priority || 'medium'
  });
  this.isModalOpen = true;
}

closeModalEdit() {
  this.isModalOpen = false;
  this.cancelEdit();
  this.editForm.reset();
  this.editingIndex = null;
}

//saveEdit() {
//  if (this.editingIndex !== null && this.editForm.valid) {
//   this.tasks[this.editingIndex] = this.editForm.value;
//   this.saveTasksToLocalStorage();
//   this.closeModalEdit();
//   this.enqueueToast('Task updated successfully!', 'success');
//  }
//}

//saveEdit() {
//  if (this.editingIndex !== null && this.editForm.valid) {
//    const updatedTask = this.editForm.value;
//    updatedTask.searchKeyword = (updatedTask.title + ' ' + (updatedTask.description || '')).toLowerCase();
//    this.tasks[this.editingIndex] = updatedTask;
//    this.saveTasksToLocalStorage();
//    this.closeModalEdit();
//    this.enqueueToast('Task updated successfully!', 'success');
//  }
//}

saveEdit() {
  if (this.editingIndex !== null && this.editForm.valid) {
    const updatedTask = this.editForm.value;
    const currentTask = this.tasks[this.editingIndex];

    updatedTask.searchKeyword = (updatedTask.title + ' ' + (updatedTask.description || '')).toLowerCase();

    const isChanged =
      updatedTask.title !== currentTask.title ||
      (updatedTask.description || '') !== (currentTask.description || '') ||
      updatedTask.priority !== currentTask.priority;

    if (!isChanged) {
      this.enqueueToast('No changes detected!', 'error');
      this.closeModalEdit(); 
      return;
    }
    this.tasks[this.editingIndex] = updatedTask;
    this.saveTasksToLocalStorage();
    this.closeModalEdit();
    this.enqueueToast('Task updated successfully!', 'success');
  }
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



cancelEdit() {
  //this.editingIndex = null;
 // this.editForm.reset();
  //this.isModalOpen = false;
  this.closeModalEdit();
 // this.enqueueToast('Edit canceled.', 'error'); 
}

  get filteredTasks(): Task[] {
  let filtered = this.tasks;

  // فلترة حسب الحالة
  if (this.selectedFilter === 'completed') {
    filtered = filtered.filter(t => t.completed);
  } else if (this.selectedFilter === 'pending') {
    filtered = filtered.filter(t => !t.completed);
  }

  // فلترة حسب البحث
  if (this.searchKeyword.trim() !== '') {
    const keyword = this.searchKeyword.toLowerCase();
    filtered = filtered.filter(t => t.searchKeyword?.includes(keyword));
  }

  //return filtered;
    return this.applySort(filtered);
}


//  get filteredTasks(): Task[] {
//  if (this.selectedFilter === 'all') return this.tasks;
//  if (this.selectedFilter === 'completed') return this.tasks.filter(t => t.completed);
//  return this.tasks.filter(t => !t.completed);
//  }

//  ngOnInit() {
  //  const savedTasks = localStorage.getItem('tasks');
   // if (savedTasks) {
  //    this.tasks = JSON.parse(savedTasks);
     //baad ma et2akad enu kel task mawjude abl mafiya searchkeyword l2n iza kent mawjude mn dunu lsearch mech hata3mela filter
   //   this.tasks.forEach(t => {
   //     t.searchKeyword = (t.title + ' ' + (t.description || '')).toLowerCase();
  //    });
  //  }
  //}
   
  ngOnInit() {
  const savedTasks = localStorage.getItem('tasks');
  if (savedTasks) {
    this.tasks = JSON.parse(savedTasks);
    this.tasks.forEach(t => {
      t.searchKeyword = (t.title + ' ' + (t.description || '')).toLowerCase();
      t.selected = t.selected ?? false; // ← للتأكد من وجود الخاصية
    });
  }

  const savedArchived = localStorage.getItem('archivedTasks');
   if (savedArchived) {
   this.archivedTasks = JSON.parse(savedArchived);
   }

  }
  
  saveTasksToLocalStorage() {
  localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }
  
  saveArchivedTasksToLocalStorage() {
  localStorage.setItem('archivedTasks', JSON.stringify(this.archivedTasks));
}

// toggleTheme() {
//  this.darkMode = !this.darkMode;
//  if (this.darkMode) {
  //  document.body.classList.add('dark-theme');
//  } else {
//    document.body.classList.remove('dark-theme');
//  }
 //  console.log('Dark mode:', this.darkMode);
 // }

   toggleTheme() {
  this.darkMode = !this.darkMode;

  if (this.darkMode) {
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
  } else {
    document.body.classList.remove('dark-mode');
    document.body.classList.add('light-mode');
  }
}


  get totalTasks(): number {
    return this.tasks.length;
  }

  get completedTasks(): number {
    return this.tasks.filter(t => t.completed).length;
  }

  get pendingTasks(): number {
    return this.tasks.filter(t => !t.completed).length;
  }

//  onEdit(index: number) {
  //  const updatedTitle = prompt('Edit Task Title:', this.tasks[index].title);
  //  const updatedDescription = prompt('Edit Task Description:', this.tasks[index].description || '');

  //  if (updatedTitle !== null && updatedTitle.trim() !== '') {
  //    this.tasks[index].title = updatedTitle.trim();
  //    this.tasks[index].description = updatedDescription || '';
  //  }
//  }

isOverdue(task: Task):boolean{
  if (!task.dueDate || task.completed) return false;

  const today = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  const todayStr = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;

  return task.dueDate < todayStr;

  
}
    


  drop(event: CdkDragDrop<Task[]>) {
    moveItemInArray(this.tasks, event.previousIndex, event.currentIndex);
    this.saveTasksToLocalStorage();
    this.enqueueToast('Tasks reordered!', 'success');
}
   
  setSort(field: 'date' | 'priority' | 'status') {
  if (this.sortField === field) {

    this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
  } else {
    this.sortField = field;
    this.sortDir = 'asc';
  }
}

private applySort(tasks: Task[]): Task[] {
  if (!this.sortField) return tasks;

  const dir = this.sortDir === 'asc' ? 1 : -1;
  const prio = { high: 1, medium: 2, low: 3 } as const;
  const stat = { pending: 1, completed: 2 } as const;

  return [...tasks].sort((a, b) => {
    if (this.sortField === 'date') {
      const ta = a.dueDate ? new Date(a.dueDate).getTime() : Number.POSITIVE_INFINITY;
      const tb = b.dueDate ? new Date(b.dueDate).getTime() : Number.POSITIVE_INFINITY;
      return dir * (ta - tb);
    }
    if (this.sortField === 'priority') {
      return dir * ((prio[a.priority as keyof typeof prio] ?? 99) -
                    (prio[b.priority as keyof typeof prio] ?? 99));
    }
    if (this.sortField === 'status') {
      return dir * ((stat[a.completed ? 'completed' : 'pending']) -
                    (stat[b.completed ? 'completed' : 'pending']));
    }
    return 0;
  });
}
   
  // Bulk Actions
completeSelected() {
  this.tasks.forEach(task => {
    if (task.completed) {
      //.completed = true;
      task.completed = false;
    }
  });
  this.saveTasksToLocalStorage();
}

deleteSelected() {
  this.tasks = this.tasks.filter(task => !task.completed);
  this.saveTasksToLocalStorage();
  this.enqueueToast('Tasks Deleted.', 'success');
}

toggleAll(event: any) {
  const checked = event.target.checked;
  this.tasks.forEach(task => task.selected = checked);
  this.saveTasksToLocalStorage();
}

archiveCompleted() {
 const completedTasks = this.tasks.filter(t => t.selected);
  if (completedTasks.length === 0) {
        this.enqueueToast('No completed tasks to archive!', 'error');
  return;
 }
 this.archivedTasks.push(...completedTasks);
  this.tasks = this.tasks.filter(t => !t.selected);

  this.saveTasksToLocalStorage();
  this.saveArchivedTasksToLocalStorage();

  const completedCount = completedTasks.filter(t => t.completed).length;
  const pendingCount = completedTasks.length - completedCount;

  this.enqueueToast(
    `${completedCount ? completedCount + ' completed' : ''} ${pendingCount ? pendingCount + ' pending' : ''} tasks archived.`,
    'success'
  );
  //this.enqueueToast('tasks archived!', 'success');
}


  goToArchived() {
    this.router.navigate(['/archived']);
  }
}


