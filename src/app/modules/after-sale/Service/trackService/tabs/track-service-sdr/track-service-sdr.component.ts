import { Component, Input, ViewChild } from '@angular/core';
import { Defect, Repair, Symptom } from '../../../../../../models/afterSaleService/trackService/sdr';
import { ModalContainerComponent } from '../../../../../../shared/components/modal-container/modal-container.component';
import { RepairModalComponent } from './modals/repair-modal/repair-modal.component';
import { SymptomModalComponent } from './modals/symptom-modal/symptom-modal.component';
import { DefectModalComponent } from './modals/defect-modal/defect-modal.component';
import { SdrService } from '../../../../../../core/services/afterSaleService/trackService/sdrService/sdr.service';
import { MessageService } from 'primeng/api';
import { ToastService } from '../../../../../../core/services/others/toast/toast.service';
import { TrackServiceSdr } from '../../../../../../models/afterSaleService/trackService/trackServiceGridItemDetail';
import { DeviceService } from '../../../../../../core/services/others/device.service';

@Component({
  selector: 'track-service-sdr',
  standalone: false,
  templateUrl: './track-service-sdr.component.html',
  styleUrl: './track-service-sdr.component.scss'
})
export class TrackServiceSdrComponent {
  @Input() currentProductId: number = 0;
  @Input() currentSvcId: number = 0;
  
  @ViewChild('repairModalContainer') repairModalContainer!: ModalContainerComponent;
  @ViewChild('repairModal') repairModal!: RepairModalComponent;

  @ViewChild('symptomModalContainer') symptomModalContainer!: ModalContainerComponent;
  @ViewChild('symptomModal') symptomModal!: SymptomModalComponent;

  @ViewChild('defectModalContainer') defectModalContainer!: ModalContainerComponent;
  @ViewChild('defectModal') defectModal!: DefectModalComponent; 
  symptomList: Symptom[] = [];
  defectList: Defect[] = [];
  repairList: Repair[] = [];
  sdrTab!:TrackServiceSdr;
  constructor(private mainService:SdrService,private toastService: ToastService,private deviceService:DeviceService) {
  }
  fillInitialList(item:TrackServiceSdr){
    this.sdrTab=item;
    setTimeout(() => {
      this.symptomList = item.symptompList.map((item)=>{return{id:item.id,title:item.title}});
      this.defectList = item.defectList.map((item)=>{return{id:item.id,title:item.title}});
      this.repairList = item.repairList.map((item)=>{return{id:item.id,title:item.title,qty:item.qty,paymentTypeId:item.paymentTypeId,price:item.price,paymentType:(item.paymentTypeId==1)?'شرکت':'مشتری'}});;
    }, 0);    
  }
 
  //#region repair
  showRepairModal() {
    this.repairModalContainer.showDialog();
    this.repairModal.currentProductId = this.currentProductId;
    this.repairModal.currentSvcId = this.currentSvcId;
    this.repairModal.resetModal();
  }
  placeRepair(selectedItem: Repair) {
    console.log(selectedItem, 'selectedItem');
    if (this.repairList.find(x => x.id == selectedItem.id) != undefined)
      return;

    /*send to api*/
    this.mainService.addRepair({id:selectedItem.id,paymentTypeId:selectedItem.paymentTypeId,qty:selectedItem.qty,svcId:this.currentSvcId}).subscribe(
      (result:any)=>{
        this.toastService.showSuccess(result.data)
        this.repairList.push(selectedItem);        
        this.repairModalContainer.closeDialog();
        this.updateSdrTab();
      }
    )
  }
  removeRepair(selectedItem: Repair) {
    if (confirm('آیا مطمئن هستید؟'))
      this.mainService.deleteRepair({id:selectedItem.id,svcId:this.currentSvcId}).subscribe(
        (result:any)=>{
          this.toastService.showSuccess(result.data)
          this.repairList.splice(this.repairList.findIndex(x => x.id == selectedItem.id), 1);
          this.repairModalContainer.closeDialog();
          this.updateSdrTab();
        }
      )  
  }
  //#endregion
  //#region symptomp
  showSymptomModal() {
    this.symptomModalContainer.showDialog();
    this.symptomModal.currentProductId = this.currentProductId;

  }
  placeSymptom(selectedItem: Symptom) {    
    if (this.symptomList.find(x => x.id == selectedItem.id) != undefined)
      return;

    /*send to api*/
    this.mainService.addSymptom({id:selectedItem.id,paymentTypeId:0,qty:1,svcId:this.currentSvcId}).subscribe(
      (result:any)=>{
        this.toastService.showSuccess(result.data)
        this.symptomList.push(selectedItem);
        this.symptomModalContainer.closeDialog();
        this.updateSdrTab();
      }
    )
  }
 
  removeSymptom(selectedItem: Symptom)  {
    if (confirm('آیا مطمئن هستید؟'))
      this.mainService.deleteSymptom({id:selectedItem.id,svcId:this.currentSvcId}).subscribe(
        (result:any)=>{
          this.toastService.showSuccess(result.data)
          this.symptomList.splice(this.symptomList.findIndex(x => x.id == selectedItem.id), 1);
          this.symptomModalContainer.closeDialog();
          this.updateSdrTab();
        }
      )      
  }
  //#endregion
  //#region defect
  showDefectModal() {
    this.defectModalContainer.showDialog();
    this.defectModal.currentProductId = this.currentProductId;

  }
  placeDefect(selectedItem: Defect) {
    console.log(selectedItem, 'selectedItem');
    if (this.defectList.find(x => x.id == selectedItem.id) != undefined)
      return;

    /*send to api*/
    this.mainService.addDefect({id:selectedItem.id,paymentTypeId:0,qty:1,svcId:this.currentSvcId}).subscribe(
      (result:any)=>{
        this.toastService.showSuccess(result.data)
        this.defectList.push(selectedItem);
        this.defectModalContainer.closeDialog();
        this.updateSdrTab();
      }
    )
    
  }
  removeDefect(selectedItem: Defect) {
    if (confirm('آیا مطمئن هستید؟'))
      this.mainService.deleteDefect({id:selectedItem.id,svcId:this.currentSvcId}).subscribe(
        (result:any)=>{
          this.toastService.showSuccess(result.data)
          this.defectList.splice(this.defectList.findIndex(x => x.id == selectedItem.id), 1);
          this.defectModalContainer.closeDialog();
          this.updateSdrTab();
        }
      )      
  }
  get isMobile(){
    return this.deviceService.isMobile;
  }
  //#endregion
  private updateSdrTab(){
    this.sdrTab.symptompList=this.symptomList;
    this.sdrTab.defectList=this.defectList;
    this.sdrTab.repairList=this.repairList;
  }
}
