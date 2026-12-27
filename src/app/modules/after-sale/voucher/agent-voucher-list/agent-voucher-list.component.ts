import { Component, OnInit, ViewChild } from '@angular/core';
import { GridviewComponent } from '../../../../shared/components/gridview/gridview.component';
import { ButtonConfig } from '../../../../models/shared/buttonConfig';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoadingService } from '../../../../core/services/others/loading/loading.service';
import { UtilityService } from '../../../../core/services/others/utility/utility.service';
import { VoucherService } from '../../../../core/services/afterSaleService/voucher/voucher.service';
import { VoucherGridItemDetail } from '../../../../models/afterSaleService/voucher/voucherGridItemDetail';
import { VoucherGridItem } from '../../../../models/afterSaleService/voucher/voucherGridItem';
import { BaseInfoService } from '../../../../core/services/afterSaleService/baseInfo/base-info.service';
import { DropDownItem } from '../../../../models/shared/dropdownItem';
import { PAYTYPELIST, VOUCHERSTATUSLIST } from '../../../../shared/constants/dropdownItems.constant';
import { AgentVoucherDetailComponent } from '../agent-voucher-detail/agent-voucher-detail.component';


@Component({
  selector: 'app-agent-voucher-list',
  standalone: false,
  templateUrl: './agent-voucher-list.component.html',
  styleUrl: './agent-voucher-list.component.scss'
})
export class AgentVoucherListComponent implements OnInit {
  private detailComponent!: AgentVoucherDetailComponent;
  @ViewChild('grdMaster') grdMaster!: GridviewComponent;
  searchBtn: ButtonConfig = { label: 'جستجو', theme: 'primary' }
  loading: boolean = false;
  list: VoucherGridItem[] = [];
  statusList: DropDownItem[] = VOUCHERSTATUSLIST;
  payTypeList: DropDownItem[] = PAYTYPELIST;
  searchForm!: FormGroup;
  showDetailFlag: boolean = false;
  selectedId: number = 0;
  activeTab: boolean = true;
  selectedItem!: VoucherGridItemDetail;
  @ViewChild(AgentVoucherDetailComponent) set priceTab(value: AgentVoucherDetailComponent) {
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
    private mainService: VoucherService,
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
      payTypeId: payTypeId,
      voucherNo: voucherNo
    }
    this.loading = true;
    this.mainService.getItems(filterObject).subscribe(response => {
      this.list = response;
      this.loading = false;
      this.activeTab = false;
    })
  }
  showDetail(item: VoucherGridItem) {
    console.log(item, 'item');
    this.selectedId = item.id;
    this.retriveDetail();
  }
  addNew(item:VoucherGridItem) {
    this.selectedId=0;
    this.showDetailFlag = true;
    setTimeout(() => {
      this.detailComponent.setInitialValues(item.voucherNo,(item.orderPrice-item.paiedPrice));      
    }, 400);
    
  }
  private initForm() {
    this.searchForm = this.fb.group({
      statusId: [0],
      payTypeId: [0],
      voucherNo: [''],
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
