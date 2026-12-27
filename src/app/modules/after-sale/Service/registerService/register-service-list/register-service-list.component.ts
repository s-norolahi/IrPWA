import { Component, OnInit, ViewChild } from '@angular/core';
import { GridviewComponent } from '../../../../../shared/components/gridview/gridview.component';
import { ModalContainerComponent } from '../../../../../shared/components/modal-container/modal-container.component';
import { ButtonConfig } from '../../../../../models/shared/buttonConfig';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { RegisterServiceService } from '../../../../../core/services/afterSaleService/registerService/register-service.service';
import { UtilityService } from '../../../../../core/services/others/utility/utility.service';
import { RegisterServiceGridItemDetail } from '../../../../../models/afterSaleService/registerService/registerServiceGridItemDetail';
import { RegisterServiceGridItem } from '../../../../../models/afterSaleService/registerService/registerServiceGridItem';
import { RegisterServiceComponent } from '../register-service/register-service.component';

@Component({
  selector: 'app-register-service-list',
  standalone:false,
  templateUrl: './register-service-list.component.html',
  styleUrl: './register-service-list.component.scss'
})
export class RegisterServiceListComponent implements OnInit{
  
  @ViewChild('grdMaster') grdMaster!: GridviewComponent;
  @ViewChild('detailContainer') detailContainer!: ModalContainerComponent;
  @ViewChild('serviceDetail', { read: RegisterServiceComponent, static: false }) serviceDetail!: RegisterServiceComponent;
  selectedItem!:RegisterServiceGridItemDetail;
  searchBtn: ButtonConfig = { label: 'جستجو', theme: 'primary' }
  loading: boolean = false;
  serviceList: RegisterServiceGridItem[] = [];
  searchForm!: FormGroup;
  showDetailFlag: boolean = false;
  selectedServiceNumber: number = 0;
  selectedSvcId: number = 0;
  activeTab: boolean = false;
  constructor(private mainService: RegisterServiceService, private utilityService: UtilityService, private fb: FormBuilder) { }
  ngOnInit(): void {
    this.initForm();
  }
  ngAfterViewInit(): void {
    this.setSearchFilterInitialValue();
    this.retriveServiceList();
  }  
  submitForm() {
    this.searchForm.markAllAsTouched();
    console.log(this.searchForm.value, 'form');
    this.retriveServiceList();
  }
  showDetail(selectedService: any) {    
    //this.serviceDetail.activeTab=0;
    this.showDetailFlag = true;    
    this.selectedServiceNumber = selectedService.serviceNo;
    this.selectedSvcId = selectedService.svcId;
    this.retriveSelectedItemFromApi(selectedService.svcId);    
  }
  backToList(){
    this.showDetailFlag=false;
    this.retriveServiceList();
  }
  retriveServiceList() {
    const { from, to, serialNo, mobile, serviceNo } = this.searchForm.value;
    const filterObject = {
      from: this.utilityService.gregurianDateShort(from),
      to: this.utilityService.gregurianDateShort(to),
      mobile: mobile,
      serialNo: serialNo,
      serviceNo: serviceNo
    }    
    this.loading = true;
    this.activeTab = false;
    this.mainService.getGridItems(filterObject).subscribe(response => {
      this.serviceList = response;
      this.loading = false;
    })
  }
  addNew(){
    this.selectedServiceNumber=0;
    this.showDetailFlag=true;
  }
  private setSearchFilterInitialValue() {
    //this.searchForm.get('from')?.setValue(this.utilityService.getPrevYear(this.searchForm.get('from')?.value));
  }
  private retriveSelectedItemFromApi(svcId:number) {           
    this.mainService.getGridItemDetail(svcId).subscribe(result=>
    {
      console.log(result,'re');
      this.selectedItem=result;
      this.serviceDetail.fillInitialValues(result);
    }          
    )    
  }
  private initForm() {
    this.searchForm = this.fb.group({
      serialNo: [''],
      serviceNo: [''],
      mobile: [''],
      from: ['', Validators.required],
      to: ['', Validators.required],
    });
  }
  
}
