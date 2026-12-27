import { Component, OnInit, ViewChild } from '@angular/core';
import { GridviewComponent } from '../../../../../shared/components/gridview/gridview.component';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DedicationServiceGridItem } from '../../../../../models/afterSaleService/dedicationService/dedicationServiceGridItem';
import { DedicationServiceGridItemDetail } from '../../../../../models/afterSaleService/dedicationService/dedicationServiceGridItemDetail';
import { ButtonConfig } from '../../../../../models/shared/buttonConfig';
import { UtilityService } from '../../../../../core/services/others/utility/utility.service';
import { DedicationServiceService } from '../../../../../core/services/afterSaleService/dedicationService/dedication-service.service';
import { DropDownItem } from '../../../../../models/shared/dropdownItem';
import { BaseInfoService } from '../../../../../core/services/afterSaleService/baseInfo/base-info.service';
import { TechnicianModalGridItem } from '../../../../../models/afterSaleService/technician/technicianModalGridItem';
import { ModalContainerComponent } from '../../../../../shared/components/modal-container/modal-container.component';
import { TechnicinModalComponent } from './modal/technicin-modal/technicin-modal.component';
import { ToastService } from '../../../../../core/services/others/toast/toast.service';

@Component({
  selector: 'app-dedication-service-list',
  standalone: false,
  templateUrl: './dedication-service-list.component.html',
  styleUrl: './dedication-service-list.component.scss'
})
export class DedicationServiceListComponent implements OnInit {
  @ViewChild('grdMaster') grdMaster!: GridviewComponent;
  searchForm!: FormGroup;
  selectedItem!: DedicationServiceGridItemDetail;
  loading: boolean = false;
  loadingDedication: boolean = false;  
  mainList: DedicationServiceGridItem[] = [];
  serviceTypeList: DropDownItem[] = [];
  selectedSvcId: number = 0;
  activeTab: boolean = false;
  searchBtn: ButtonConfig = { label: 'جستجو', theme: 'primary' }
  saveBtn: ButtonConfig = { label: 'ثبت', theme: 'primary',class:'leftFloat' }
  pickTechnicianBtn: ButtonConfig = { label: 'انتخاب تکنسین', theme: 'primary' }
  @ViewChild('techContainer') techContainer!: ModalContainerComponent;
  @ViewChild('techModal') techModal!: TechnicinModalComponent;
  constructor(
    private mainService: DedicationServiceService,
    private baseInfoService: BaseInfoService,    
    private utilityService: UtilityService,
    private toastService:ToastService,
    private fb:FormBuilder,
  ) { }
  ngOnInit(): void {
    this.initForm();
    this.retriveServiceTypeList();
  }
  submitForm() {
    this.searchForm.markAllAsTouched();
    console.log(this.searchForm.value, 'form');
    this.retriveServiceList();
  }
 
  openTechnicianModal(selectedRow:DedicationServiceGridItem){
    this.selectedSvcId=selectedRow.svcId
    this.techContainer.showDialog();
  }
  dedicateTechnician(selectedRow:DedicationServiceGridItem){
    let finded=this.mainList.find(x=>x.svcId==this.selectedSvcId);
    if(!finded || !(finded.technicianId>0))
      return
    this.loadingDedication=true;
    this.mainService.dedicate({svcId:this.selectedSvcId, technicianId:finded.technicianId}).subscribe((result:any) =>
       {
        this.toastService.showSuccess(result.data);
        this.loadingDedication=false;
        finded.saved=true;
      });
  }
  placeTechnician(technician:TechnicianModalGridItem){
    this.techContainer.closeDialog();
    let finded=this.mainList.find(x=>x.svcId==this.selectedSvcId)
    if(!finded)
      return;
    finded.technicianId=technician.id;
    finded.technicianName=technician.name;

  }
  retriveServiceList() {
    const { from, to, serviceTypeId } = this.searchForm.value;
    const filterObject = {
      fromDate: this.utilityService.gregurianDateShort(from),
      toDate: this.utilityService.gregurianDateShort(to),
      serviceTypeId: serviceTypeId,
    }
    this.loading = true;
    this.mainService.getGridItems(filterObject).subscribe(response => {
      this.mainList = response;
      this.loading = false;
      this.activeTab = false;
    })
  }
  private retriveServiceTypeList() {
    this.baseInfoService.getServiceTypeList().subscribe(response => this.serviceTypeList = response);
  }
  private initForm() {
    this.searchForm = this.fb.group({      
      serviceTypeId: [0],      
      from: ['', Validators.required],
      to: ['', Validators.required],
    });
  }
}
