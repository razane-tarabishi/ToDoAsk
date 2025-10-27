import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TaskspageComponent } from './components/taskspage/taskspage.component';
import { TaskArchivedComponent } from './components/task-archived/task-archived.component';
const routes: Routes = [
   { path: '', component: TaskspageComponent },
   { path: 'archived', component: TaskArchivedComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
