import { Component, OnInit, ViewChild } from '@angular/core';
import { VACATIONSTATUSLIST } from '../../../../shared/constants/dropdownItems.constant';
import { DropDownItem } from '../../../../models/shared/dropdownItem';
import { GridviewComponent } from '../../../../shared/components/gridview/gridview.component';
import { ButtonConfig } from '../../../../models/shared/buttonConfig';
import { VacationGridItem } from '../../../../models/afterSaleService/vacation/vacationGridItem';
import { VacationGridItemDetail } from '../../../../models/afterSaleService/vacation/vacationGridItemDetail';
import { VacationDetailComponent } from '../vacation-detail/vacation-detail.component';
import { LoadingService } from '../../../../core/services/others/loading/loading.service';
import { UtilityService } from '../../../../core/services/others/utility/utility.service';
import { VoucherService } from '../../../../core/services/afterSaleService/voucher/voucher.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VacationService } from '../../../../core/services/afterSaleService/vacation/vacation.service';

@Component({
  selector: 'app-vacation-list',
  standalone:false,
  templateUrl: './vacation-list.component.html',
  styleUrl: './vacation-list.component.scss'
})
export class VacationListComponent implements OnInit {
  @ViewChild('grdMaster') grdMaster!: GridviewComponent;
  private detailComponent!: VacationDetailComponent;
  searchBtn: ButtonConfig = { label: 'جستجو', theme: 'primary' }
  loading: boolean = false;
  selectedId: number = 0;
  list: VacationGridItem[] = [];
  statusList: DropDownItem[] = VACATIONSTATUSLIST;
  selectedItem!: VacationGridItemDetail;
  showDetailFlag: boolean = false;
  searchForm!: FormGroup;
  activeTab: boolean = true;
 @ViewChild(VacationDetailComponent) set detail (value: VacationDetailComponent) {
    if (value) {
      this.detailComponent = value;
      this.detailComponent.reset();
      if (this.selectedItem != null && this.selectedId>0)
        this.detailComponent.fillForm(this.selectedItem);      
    }
 };
  ngOnInit(): void {
    this.initForm();
  }
  constructor(
    private loadingService: LoadingService,
    private utilityService: UtilityService,
    private mainService: VacationService,
    private fb: FormBuilder
  ) { }
  submitForm() {
    this.searchForm.markAllAsTouched();
    this.retriveList();
  }
  retriveList() {
    const { from, to, statusId, payTypeId, voucherNo } = this.searchForm.value;
    const filterObject = {
      from: this.utilityService.gregurianDateShort(from),
      to: this.utilityService.gregurianDateShort(to),
      statusId: statusId,      
    }
    this.loading = true;
    this.mainService.getItems(filterObject).subscribe(response => {
      this.list = response;
      this.loading = false;
      this.activeTab = false;
    })
  }
  showDetail(item: VacationGridItem) {
    console.log(item, 'item');
    this.selectedId = item.id;
    this.retriveDetail();
  }
  addNew() {
    this.selectedId=0;
    this.showDetailFlag = true;
  }
  private initForm() {
    this.searchForm = this.fb.group({
      statusId: [0],      
      from: ['', Validators.required],
      to: ['', Validators.required],
    });
  }
  backToList() {
    this.showDetailFlag = false;
    this.retriveList();
  }
  private retriveDetail() {
    this.loadingService.show();
    this.mainService.getItemDetail(this.selectedId).subscribe(response => {
      console.log(response, 'response');
      this.selectedItem=response;
      this.showDetailFlag = true;     
      this.loadingService.hide();
    })
  }

}
