import { NgModule, ViewChild } from '@angular/core';
import { Router, RouterModule, Routes } from '@angular/router';
import { MainDashboardComponent } from './main-dashboard/main-dashboard.component';
import { AuthGuard } from '../../core/gouards/auth.guard';
import { GridColumn, GridviewComponent } from '../../shared/components/gridview/gridview.component';
import { ToastService } from '../../core/services/others/toast/toast.service';
import { UtilityService } from '../../core/services/others/utility/utility.service';
import { LmsDashboardComponent } from './lms-dashboard/lms-dashboard.component';


const routes: Routes = [
  // { path: '', component: MainDashboardComponent,canActivate: [AuthGuard] },
  { path: '', component: MainDashboardComponent,canActivate:[AuthGuard] },
  { path: 'lmsDashboard', component: LmsDashboardComponent,canActivate:[AuthGuard] },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
