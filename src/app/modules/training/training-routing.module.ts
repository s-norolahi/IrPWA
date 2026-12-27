import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PublicTrainingListComponent } from './public-training-list/public-training-list.component';
import { AuthGuard } from '../../core/gouards/auth.guard';

const routes: Routes = [
  { path: '', component: PublicTrainingListComponent,canActivate: [AuthGuard]},
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TrainingRoutingModule { }
