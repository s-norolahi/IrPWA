import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { CLayoutComponent } from '../../layout/c-layout/c-layout.component';
import { SharedModule } from '../../shared/shared.module';
import { MainDashboardComponent } from './main-dashboard/main-dashboard.component';


import { ModalContainerComponent } from '../../shared/components/modal-container/modal-container.component';
import { LmsDashboardComponent } from './lms-dashboard/lms-dashboard.component';

@NgModule({
  declarations: [MainDashboardComponent,LmsDashboardComponent
    ],
  imports: [
    CommonModule,
    
    SharedModule,    
    DashboardRoutingModule,
        ModalContainerComponent,
  ]
})
export class DashboardModule { }
