import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AfterSaleRoutingModule } from './after-sale-routing.module';


import { SharedModule } from '../../shared/shared.module';
import { TrackServiceListComponent } from './Service/trackService/track-service-list/track-service-list.component';
import { TrackServiceDetailComponent } from './Service/trackService/track-service-detail/track-service-detail.component';
import { CompleteDocumentsComponent } from './Service/complete-documents/complete-documents.component';
import { TrackServiceCustomerComponent } from './Service/trackService/tabs/track-service-customer/track-service-customer.component';
import { TrackServiceStatusComponent } from './Service/trackService/tabs/track-service-status/track-service-status.component';
import { TrackServicePartsComponent } from './Service/trackService/tabs/track-service-parts/track-service-parts.component';
import { TrackServiceSdrComponent } from './Service/trackService/tabs/track-service-sdr/track-service-sdr.component';
import { TrackServiceAttachmentComponent } from './Service/trackService/tabs/track-service-attachment/track-service-attachment.component';
import { RepairModalComponent } from './Service/trackService/tabs/track-service-sdr/modals/repair-modal/repair-modal.component';
import { DefectModalComponent } from './Service/trackService/tabs/track-service-sdr/modals/defect-modal/defect-modal.component';
import { SymptomModalComponent } from './Service/trackService/tabs/track-service-sdr/modals/symptom-modal/symptom-modal.component';
import { WowPartModalComponent } from './Service/trackService/tabs/track-service-parts/modal/wow-part-modal/wow-part-modal.component';
import { WaitingPartModalComponent } from './Service/trackService/tabs/track-service-parts/modal/waiting-part-modal/waiting-part-modal.component';
import { TrackServicePricesComponent } from './Service/trackService/tabs/track-service-prices/track-service-prices.component';
import { TrackServiceMoreInfoComponent } from './Service/trackService/tabs/track-service-more-info/track-service-more-info.component';
import { RegisterServiceListComponent } from './Service/registerService/register-service-list/register-service-list.component';
import { RegisterServiceComponent } from './Service/registerService/register-service/register-service.component';
import { OrderListComponent } from './Service/order/order-list/order-list.component';
import { OrderDetailComponent } from './Service/order/order-detail/order-detail.component';
import { OrderPartModalComponent } from './Service/order/modal/order-part-modal/order-part-modal.component';
import { CarouselModule } from 'primeng/carousel';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { DedicationServiceListComponent } from './Service/dedicationService/dedication-service-list/dedication-service-list.component';
import { TechnicinModalComponent } from './Service/dedicationService/dedication-service-list/modal/technicin-modal/technicin-modal.component';
import { SerialInqueryComponent } from './Serial/serial-inquery/serial-inquery.component';
import { NewsComponent } from './news/news.component';
import { PartImageComponent } from './part-image/part-image.component';
import { AgentVoucherListComponent } from './voucher/agent-voucher-list/agent-voucher-list.component';
import { AgentVoucherDetailComponent } from './voucher/agent-voucher-detail/agent-voucher-detail.component';
import { VacationListComponent } from './vacation/vacation-list/vacation-list.component';
import { VacationDetailComponent } from './vacation/vacation-detail/vacation-detail.component';
import { WalletSummuryComponent } from './wallet/wallet-summury/wallet-summury.component';
import { WalletDetailComponent } from './wallet/wallet-detail/wallet-detail.component';
import { WarrantyConfirmComponent } from './warranty-confirm/warranty-confirm.component';
import { AgentLetterTypeComponent } from './agent-letter-type/agent-letter-type.component';




@NgModule({
  declarations: [
    RegisterServiceComponent,
    TrackServiceListComponent,
    TrackServiceDetailComponent,
    CompleteDocumentsComponent,
    TrackServiceCustomerComponent,
    TrackServiceStatusComponent,
    TrackServicePricesComponent,
    TrackServicePartsComponent,
    TrackServiceSdrComponent,
    TrackServiceAttachmentComponent,
    RepairModalComponent,
    DefectModalComponent,
    SymptomModalComponent,
    RepairModalComponent,
    WowPartModalComponent,
    WaitingPartModalComponent,
    TrackServiceMoreInfoComponent,
    RegisterServiceListComponent,OrderListComponent,
    OrderDetailComponent,OrderPartModalComponent,
    DedicationServiceListComponent,TechnicinModalComponent,
    SerialInqueryComponent,
    NewsComponent,PartImageComponent,
    AgentVoucherListComponent,AgentVoucherDetailComponent,
    VacationListComponent,VacationDetailComponent,
    WalletSummuryComponent,WalletDetailComponent,WarrantyConfirmComponent,AgentLetterTypeComponent
  ],
  imports: [
    CommonModule,
    AfterSaleRoutingModule,
    SharedModule,
    CarouselModule,
    TagModule,
    ButtonModule
    
  ]
})
export class AfterSaleModule { }
