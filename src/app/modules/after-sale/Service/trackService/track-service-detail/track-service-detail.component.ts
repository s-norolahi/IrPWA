import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { ButtonConfig } from '../../../../../models/shared/buttonConfig';
import { TrackServiceCustomerComponent } from '../tabs/track-service-customer/track-service-customer.component';
import { TrackServiceStatusComponent } from '../tabs/track-service-status/track-service-status.component';
import { TrackServiceGridItemDetail, TrackServiceMoreInfo } from '../../../../../models/afterSaleService/trackService/trackServiceGridItemDetail';
import { TrackServiceSdrComponent } from '../tabs/track-service-sdr/track-service-sdr.component';
import { TrackServicePartsComponent } from '../tabs/track-service-parts/track-service-parts.component';
import { TrackServicePricesComponent } from '../tabs/track-service-prices/track-service-prices.component';
import { TrackServiceMoreInfoComponent } from '../tabs/track-service-more-info/track-service-more-info.component';
import { TrackServiceAttachmentComponent } from '../tabs/track-service-attachment/track-service-attachment.component';
import { LoadingService } from '../../../../../core/services/others/loading/loading.service';


@Component({
  selector: 'track-service-detail',
  standalone: false,
  templateUrl: './track-service-detail.component.html',
  styleUrl: './track-service-detail.component.scss'
})
export class TrackServiceDetailComponent {
  private statusComponent!: TrackServiceStatusComponent;
  private sdrComponent!: TrackServiceSdrComponent;
  private partComponent!: TrackServicePartsComponent;
  private priceComponent!: TrackServicePricesComponent;
  private moreInfoComponent!: TrackServiceMoreInfoComponent;
  private attachmentComponent!: TrackServiceAttachmentComponent;




  @Input() selectedServiceNo: number = 0;
  @Input() selectedItem!: TrackServiceGridItemDetail;
  @Output() backClick = new EventEmitter<any>;
  @Output() backToList=new EventEmitter<any>();
  @ViewChild('customerComponent') customerComponent!: TrackServiceCustomerComponent;

  //@ViewChild('statusComponent') statusComponent!: TrackServiceStatusComponent;
  //@ViewChild('statusComponent', { read: TrackServiceStatusComponent, static: false }) statusComponent!: TrackServiceStatusComponent;
  loading:boolean=false;
  saveBtnConfig: ButtonConfig = { label: 'ذخیره',class:'SaveBtnTrackService' }
  activeTab: number = 0;
  @ViewChild(TrackServiceStatusComponent) set statusTab(value: TrackServiceStatusComponent) {
    if (value) { // Only trigger when the child exists
      this.statusComponent = value;
      this.statusComponent.selectedItem = this.selectedItem.statusTab;
      this.statusComponent.fillForm();
    }
  };

  @ViewChild(TrackServiceSdrComponent) set sdrTab(value: TrackServiceSdrComponent) {
    if (value) {
      this.sdrComponent = value;
      this.sdrComponent.fillInitialList(this.selectedItem.sdrTab)
    }
  };
  @ViewChild(TrackServicePartsComponent) set partTab(value: TrackServicePartsComponent) {
    if (value) {
      this.partComponent = value;
      this.partComponent.fillInitialList(this.selectedItem.partTab);
    }
  };
  @ViewChild(TrackServiceAttachmentComponent) set attachmentTab(value: TrackServiceAttachmentComponent) {
    if (value)
    {
      this.attachmentComponent = value;
      //this.attachmentComponent.fillAttachmentList(this.selectedItem.attachmentTab);
      this.attachmentComponent.refreshData();
    }
      

  };
  @ViewChild(TrackServicePricesComponent) set priceTab(value: TrackServicePricesComponent) {
    if (value) {
      this.priceComponent = value;
      this.priceComponent.fillForm(this.selectedItem.priceTab);
    }
  };
  @ViewChild(TrackServiceMoreInfoComponent) set moreInfoTab(value: TrackServiceMoreInfoComponent) {
    if (value) {
      this.moreInfoComponent = value;
      this.moreInfoComponent.fillForm(this.selectedItem.moreInfoTab);
    }
  };

  constructor(private loadingService:LoadingService) {
    
    
  }
  ngAfterViewInit() {
    if (this.selectedItem)
      this.customerComponent.currentCustomer = this.selectedItem.customerTab;
  }
  submit() {
    this.loading=true;
    if (this.activeTab == 0)
      this.customerComponent.submit();
    if (this.activeTab == 1)
      this.statusComponent.submit();
    if (this.activeTab == 4)
      this.attachmentComponent.submit();
    if (this.activeTab == 5)
      this.priceComponent.submit();
    if (this.activeTab == 6)
      this.moreInfoComponent.submit();
  }
  afterStatusSave(serviceStatusId:number){
    if (serviceStatusId==4 ||serviceStatusId==5)
        this.backToList.emit();
  }
  setSelectedTab(selectedTab: number) {
    if (this.activeTab == 0)
      this.checkCustomerTabDirty(selectedTab);
    else
      this.activeTab = selectedTab;

  }
  changeProductId(productId: number) {
    this.selectedItem.statusTab.productId = productId;
  }

  private checkCustomerTabDirty(selectedTab: number) {
    if (this.customerComponent.form.dirty)
      if (!this.getConfirmForChangeTab())
        return;
    this.activeTab = selectedTab;
  }
  private getConfirmForChangeTab() {
    return confirm('اطلاعات تغییر داده شده تغییر نخواهد کرد.آیا مطمئن هستید؟');
  }
  get showSaveBtn() {
    const includeSaveBtn = [0, 1, 4, 5, 6]
    return includeSaveBtn.includes(this.activeTab);
  }
}
