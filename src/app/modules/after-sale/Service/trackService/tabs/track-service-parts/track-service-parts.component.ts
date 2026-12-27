import { Component, Input, ViewChild } from '@angular/core';
import { DeleteTrackServicePart, TrackServicePart, TrackServiceWaitingPart } from '../../../../../../models/afterSaleService/trackService/trackServicePart';
import { ModalContainerComponent } from '../../../../../../shared/components/modal-container/modal-container.component';
import { WowPartModalComponent } from './modal/wow-part-modal/wow-part-modal.component';
import { ToastService } from '../../../../../../core/services/others/toast/toast.service';
import { PartService } from '../../../../../../core/services/afterSaleService/partService/part.service';
import { TrackServicePartTab } from '../../../../../../models/afterSaleService/trackService/trackServiceGridItemDetail';
import { WaitingPartModalComponent } from './modal/waiting-part-modal/waiting-part-modal.component';
import { LoadingService } from '../../../../../../core/services/others/loading/loading.service';

@Component({
  selector: 'track-service-parts',
  standalone: false,
  templateUrl: './track-service-parts.component.html',
  styleUrl: './track-service-parts.component.scss'
})
export class TrackServicePartsComponent {
  @ViewChild('wowContainer') wowModalContainer!: ModalContainerComponent;
  @ViewChild('wowModal') wowModal!: WowPartModalComponent;
  @ViewChild('waitingContainer') waitingModalContainer!: ModalContainerComponent;
  @ViewChild('waitingModal') waitingModal!: WaitingPartModalComponent;

  @Input() currentSvcId: number = 0;
  partWarrantyTypeId: number = 1;
  warrantyPartList: TrackServicePart[] = [];
  outOfWarrantyPartList: TrackServicePart[] = [];
  waitingPartList: TrackServiceWaitingPart[] = [];
  partTab!: TrackServicePartTab
  constructor(private mainService: PartService, private toastService: ToastService,private loadingService:LoadingService) { }
  fillInitialList(item: TrackServicePartTab) {    
    setTimeout(() => {
      this.partTab=item;
      this.warrantyPartList = item.warrantyList.map((item) => { return { partName: item.partName, partNo: item.partNo, price: item.price, qty: item.qty, transNo: item.transNo } });
      this.outOfWarrantyPartList = item.outWarrantyList.map((item) => { return { partName: item.partName, partNo: item.partNo, price: item.price, qty: item.qty, transNo: item.transNo } });
      this.waitingPartList = item.waitingList.map((item) => { return { partName: item.partName, partNo: item.partNo, qty: item.qty, orderNo: item.orderNo, status: item.status } });
    }, 0);
  }
  placeWowPart(selectedItem: TrackServicePart) {
    if (this.isExistPartNo(selectedItem))
      return;
    (this.partWarrantyTypeId == 1) ?
      this.addWarrantyPart(selectedItem) : this.addoutWarrantyPart(selectedItem);
  }


  //#region waitingPart
  showwaitingModal() {
    this.waitingModalContainer.showDialog();
  }
  removeWaitingPart(selectedItem: TrackServicePart) {
    if (confirm('آیا مطمئن هستید؟'))
    {
      this.loadingService.show();
      this.mainService.deleteWaitingPart({ partNo: selectedItem.partNo, svcId: this.currentSvcId }).subscribe(
        (result: any) => {
          this.toastService.showSuccess(result.data)
          this.waitingPartList.splice(this.waitingPartList.findIndex(x => x.partNo == selectedItem.partNo), 1);
          this.updatePartTab();
          this.loadingService.hide();
        }
      )
    }
     
  }
  placeWaitingPart(selectedItem: TrackServicePart) {
    if (this.isExistWaitingPartNo(selectedItem))
      return;
    this.addWaitingPart(selectedItem)
  }

  //#endregion

  //#region warranty
  showWarrantyModal() {
    this.partWarrantyTypeId = 1;
    this.openWowModal();
  }

  removeWarrantyPart(selectedItem: TrackServicePart) {
    if (confirm('آیا مطمئن هستید؟'))
    {
      this.loadingService.show();
      this.mainService.deleteWarrantyPart({ partNo: selectedItem.partNo, svcId: this.currentSvcId }).subscribe(
        (result: any) => {
          this.toastService.showSuccess(result.data)
          this.warrantyPartList.splice(this.warrantyPartList.findIndex(x => x.partNo == selectedItem.partNo), 1);
          this.updatePartTab();
          this.loadingService.hide();
        }
      )
    }
      
  }
  //#endregion
  //#region outOfwarranty
  showOutOfWarrantyModal() {
    this.partWarrantyTypeId = 2;
    this.openWowModal();
  }
  removeOutOfWarrantyPart(selectedItem: TrackServicePart) {
    if (confirm('آیا مطمئن هستید؟'))
    {
      this.loadingService.show();
      this.mainService.deleteOutWarrantyPart({ partNo: selectedItem.partNo, svcId: this.currentSvcId }).subscribe(
        (result: any) => {
          this.toastService.showSuccess(result.data)
          this.outOfWarrantyPartList.splice(this.outOfWarrantyPartList.findIndex(x => x.partNo == selectedItem.partNo), 1);
          this.updatePartTab();
          this.loadingService.hide();
        }
      )
    }
     
  }
  get partModalTitle(): string {
    return (this.partWarrantyTypeId == 1) ? 'انتخاب قطعه گارانتی' : 'انتخاب قطعه غیر گارانتی'
  }
  //#endregion
  private openWowModal() {
    this.wowModalContainer.showDialog();
    this.wowModal.resetForm();
  }
  private isExistPartNo(selectedItem: TrackServicePart): boolean {
    if (this.warrantyPartList.find(x => x.partNo == selectedItem.partNo) != undefined)
      return true;
    if (this.outOfWarrantyPartList.find(x => x.partNo == selectedItem.partNo) != undefined)
      return true;
    return false;
  }
  private isExistWaitingPartNo(selectedItem: TrackServicePart): boolean {
    if (this.waitingPartList.find(x => x.partNo == selectedItem.partNo) != undefined)
      return true;
    return false;
  }
  private addWaitingPart(selectedItem: TrackServicePart) {
    this.loadingService.show();
    this.mainService.addWaitingPart({ partNo: selectedItem.partNo, transNo: selectedItem.transNo, qty: selectedItem.qty, svcId: this.currentSvcId }).subscribe(
      (result: any) => {
        this.toastService.showSuccess(result.data)
        this.waitingPartList.push({ orderNo: '', partName: selectedItem.partName, partNo: selectedItem.partNo, qty: selectedItem.qty, status: '' });
        this.waitingModalContainer.closeDialog();
        this.updatePartTab();
        this.loadingService.hide();
      })
  }
  private addWarrantyPart(selectedItem: TrackServicePart) {
    this.loadingService.show();
    this.mainService.addWarrantyPart({ partNo: selectedItem.partNo, transNo: selectedItem.transNo, qty: selectedItem.qty, svcId: this.currentSvcId }).subscribe(
      (result: any) => {
        this.toastService.showSuccess(result.data)
        this.warrantyPartList.push(selectedItem);
        this.wowModalContainer.closeDialog();
        this.updatePartTab();
        this.loadingService.hide();
      })
  }
  private addoutWarrantyPart(selectedItem: TrackServicePart) {
    this.loadingService.show();
    this.mainService.addoutWarrantyPart({ partNo: selectedItem.partNo, transNo: selectedItem.transNo, qty: selectedItem.qty, svcId: this.currentSvcId }).subscribe(
      (result: any) => {
        this.toastService.showSuccess(result.data)
        this.outOfWarrantyPartList.push(selectedItem);
        this.wowModalContainer.closeDialog();
        this.updatePartTab();
        this.loadingService.hide();
      })
  }
  private updatePartTab(){
    this.partTab.outWarrantyList=this.outOfWarrantyPartList;
    this.partTab.warrantyList=this.warrantyPartList;
    this.partTab.waitingList=this.waitingPartList;
  }

}
