import { Component, OnInit, ViewChild } from '@angular/core';
import { GridColumn, GridviewComponent } from '../../../../../shared/components/gridview/gridview.component';
import { TrackServiceService } from '../../../../../core/services/afterSaleService/trackService/track-service.service';
import { TrackServiceGridItem } from '../../../../../models/afterSaleService/trackService/TrackSeviceGridItem';
import { UtilityService } from '../../../../../core/services/others/utility/utility.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ButtonConfig } from '../../../../../models/shared/buttonConfig';
import { ModalContainerComponent } from '../../../../../shared/components/modal-container/modal-container.component';
import { TrackServiceDetailComponent } from '../track-service-detail/track-service-detail.component';
import { TrackServiceGridItemDetail } from '../../../../../models/afterSaleService/trackService/trackServiceGridItemDetail';
import { LoadingService } from '../../../../../core/services/others/loading/loading.service';
import { DropDownItem } from '../../../../../models/shared/dropdownItem';

@Component({
  selector: 'app-track-service-list',
  standalone: false,
  templateUrl: './track-service-list.component.html',
  styleUrl: './track-service-list.component.scss'
})
export class TrackServiceListComponent implements OnInit {
  @ViewChild('grdMaster') grdMaster!: GridviewComponent;
  @ViewChild('detailContainer') detailContainer!: ModalContainerComponent;
  @ViewChild('serviceDetail', { read: TrackServiceDetailComponent, static: false }) serviceDetail!: TrackServiceDetailComponent;
  selectedItem!: TrackServiceGridItemDetail;
  searchBtn: ButtonConfig = { label: 'جستجو', theme: 'primary' }
  loading: boolean = false;
  serviceList: TrackServiceGridItem[] = [];
  searchForm!: FormGroup;
  showDetailFlag: boolean = false;
  selectedServiceNumber: number = 0;
  selectedSvcId: number = 0;
  activeTab: boolean = false;
  statusList: DropDownItem[] = [{label:'---',value:0}];
  constructor(
    private trackService: TrackServiceService,
    private utilityService: UtilityService,
    private loadingService: LoadingService,
    private fb: FormBuilder
  ) { }
  ngOnInit(): void {
    this.retriveServiceStatusItems();
    this.initForm();
  }
  ngAfterViewInit(): void {

    setTimeout(() => {
      this.setSearchFilterInitialValue();
      this.retriveServiceList();
    }, 100);
  }
  submitForm() {
    this.searchForm.markAllAsTouched();
    console.log(this.searchForm.value, 'form');
    this.retriveServiceList();
  }
  showDetail(selectedService: any) {
    //this.serviceDetail.activeTab=0;    
    this.selectedServiceNumber = selectedService.serviceNo;
    this.selectedSvcId = selectedService.svcId;
    this.retriveSelectedItemFromApi(selectedService.svcId);
  }
  retriveServiceList() {

    const { from, to, serialNo, mobile, serviceNo,statusId } = this.searchForm.value;
    const filterObject = {
      from: this.utilityService.gregurianDateShort(from),
      to: this.utilityService.gregurianDateShort(to),
      mobile: mobile,
      serialNo: serialNo,
      serviceNo: serviceNo,
      statusId:statusId
    }
    console.log(filterObject, 'filter object');
    this.loading = true;
    this.activeTab = false;
    this.trackService.getGridItems(filterObject).subscribe(response => {
      this.serviceList = response;
      this.loading = false;
    })
  }
  backToList() {
    this.showDetailFlag = false;
    this.retriveServiceList();
  }
  private initForm() {
    this.searchForm = this.fb.group({
      serialNo: [''],
      serviceNo: [''],
      mobile: [''],
      statusId:[0],
      from: ['', Validators.required],
      to: ['', Validators.required],
    });
  }
  private setSearchFilterInitialValue() {
    this.searchForm.get('from')?.setValue(this.utilityService.getPrevYear(this.searchForm.get('from')?.value));    
  }
  private retriveSelectedItemFromApi(svcId: number) {
    /*todo:fetch data from api and implement backend*/
    this.loadingService.show();
    this.trackService.getGridItemDetail(svcId).subscribe(result => {
      this.loadingService.hide();
      this.selectedItem = result;
      this.showDetailFlag = true;
    }

    )
  }
  private retriveServiceStatusItems() {
    this.trackService.getServiceStatusItems().subscribe((response) => {      
      this.statusList=this.statusList.concat(response);
    });
  }

}
