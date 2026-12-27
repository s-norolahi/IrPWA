import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from '../../core/gouards/auth.guard';

import { TrackServiceListComponent } from './Service/trackService/track-service-list/track-service-list.component';
import { CompleteDocumentsComponent } from './Service/complete-documents/complete-documents.component';
import { RegisterServiceListComponent } from './Service/registerService/register-service-list/register-service-list.component';
import { OrderListComponent } from './Service/order/order-list/order-list.component';
import { OrderDetailComponent } from './Service/order/order-detail/order-detail.component';
import { OrderPartModalComponent } from './Service/order/modal/order-part-modal/order-part-modal.component';
import { DedicationServiceListComponent } from './Service/dedicationService/dedication-service-list/dedication-service-list.component';
import { SerialInqueryComponent } from './Serial/serial-inquery/serial-inquery.component';
import { NewsComponent } from './news/news.component';
import { PartImageComponent } from './part-image/part-image.component';
import { AgentVoucherListComponent } from './voucher/agent-voucher-list/agent-voucher-list.component';
import { VacationDetailComponent } from './vacation/vacation-detail/vacation-detail.component';
import { VacationListComponent } from './vacation/vacation-list/vacation-list.component';
import { WalletSummuryComponent } from './wallet/wallet-summury/wallet-summury.component';
import { WarrantyConfirmComponent } from './warranty-confirm/warranty-confirm.component';
import { AgentLetterTypeComponent } from './agent-letter-type/agent-letter-type.component';



const routes: Routes = [
  { path: 'rergisterOrder', component: OrderListComponent,canActivate: [AuthGuard] },
  { path: 'rergisterService', component: RegisterServiceListComponent,canActivate: [AuthGuard] },
  { path: 'trackService', component: TrackServiceListComponent,canActivate: [AuthGuard] },
  { path: 'completeDocument', component: CompleteDocumentsComponent,canActivate: [AuthGuard] },
  { path: 'dedicationService', component: DedicationServiceListComponent,canActivate: [AuthGuard] },
  { path: 'serialWarrantyInfo', component: SerialInqueryComponent,canActivate: [AuthGuard] },
  { path: 'news', component: NewsComponent,canActivate: [AuthGuard] },
  { path: 'partImage', component: PartImageComponent,canActivate: [AuthGuard] },
  { path: 'agentVoucher', component: AgentVoucherListComponent,canActivate: [AuthGuard] },
  { path: 'vacation', component: VacationListComponent,canActivate: [AuthGuard] },
  { path: 'wallet', component: WalletSummuryComponent,canActivate: [AuthGuard] },
  { path: 'warrantyConfirm', component: WarrantyConfirmComponent,canActivate: [AuthGuard] },
  { path: 'agentLetterType', component: AgentLetterTypeComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AfterSaleRoutingModule { }
