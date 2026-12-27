import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TrainingRoutingModule } from './training-routing.module';
import { SharedModule } from '../../shared/shared.module';
import { PublicTrainingListComponent } from './public-training-list/public-training-list.component';


@NgModule({
  declarations: [PublicTrainingListComponent],
  imports: [
    CommonModule,
    TrainingRoutingModule,
    SharedModule,
  ]
})
export class TrainingModule { }
