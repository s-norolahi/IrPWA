import { Component, OnInit, ViewChild } from '@angular/core';
import { DropDownItem } from '../../../../../models/shared/dropdownItem';
import { PartOrderService } from '../../../../../core/services/afterSaleService/partOrder/part-order.service';
import { UtilityService } from '../../../../../core/services/others/utility/utility.service';
import { BaseInfoService } from '../../../../../core/services/afterSaleService/baseInfo/base-info.service';
import { ButtonConfig } from '../../../../../models/shared/buttonConfig';
import { PartOrderGridItemDetail } from '../../../../../models/afterSaleService/order/orderGridItemDetail';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PartOrderGridItem } from '../../../../../models/afterSaleService/order/orderGridItem';
import { OrderDetailComponent } from '../order-detail/order-detail.component';

@Component({
  selector: 'app-order-list',
  standalone: false,
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.scss'
})
export class OrderListComponent implements OnInit {
  @ViewChild('detail', { read: OrderDetailComponent, static: false }) detailComponent!: OrderDetailComponent;  
  selectedItem!: PartOrderGridItemDetail;
  selectedRowId: number = 0;
  mainList: PartOrderGridItem[] = [];
  searchForm!: FormGroup;
  searchBtn: ButtonConfig = { label: 'جستجو', theme: 'primary' }
  orderStatusList: DropDownItem[] = [];
  showDetailFlag: boolean = false;
  loading: boolean = false;
  activeTab: boolean = false;
  constructor(
    private mainService: PartOrderService,
    private utilityService: UtilityService,
    private fb: FormBuilder,
    private baseInfoService: BaseInfoService,) {

  }
  ngOnInit(): void {
    this.retriveOrderStatusList();
    this.initForm();
    
  }
  ngAfterViewInit() {
    this.setSearchFilterInitialValue();
    //this.activeTab=this.mainList.length==0;
    this.retriveList();
  }
  submitForm() {
    this.searchForm.markAllAsTouched();
    if (!this.searchForm.valid)
      return;
    this.retriveList();
  }
  retriveList() {
    const { from, to, statusId, serviceNo } = this.searchForm.value;
    const filterObject = {
      from: this.utilityService.gregurianDateShort(from),
      to: this.utilityService.gregurianDateShort(to),
      statusId: statusId,
      serviceNo: serviceNo
    }
    this.loading = true;
    this.mainService.getGridItems(filterObject).subscribe(response => {
      this.loading = false;
      this.mainList = response;
      this.activeTab=false;
    })
  }
  addNew() {
    this.showDetailFlag = true;
    this.selectedRowId=0;    
  }
  showDetail(selectedRow: PartOrderGridItem) {
    this.showDetailFlag = true;
    this.selectedRowId = selectedRow.orderId;
    this.retriveSelectedItem(selectedRow.orderId);
  }
  backToList() {
    this.showDetailFlag = false;
    this.retriveList();
  }
  backBtnClick(){
    this.showDetailFlag = false;
    setTimeout(() => {
      this.activeTab=false;  
    }, 0);
    
  }

  private retriveOrderStatusList() {
    this.baseInfoService.getOrderStatusList().subscribe(response => this.orderStatusList = response);
  }
  private setSearchFilterInitialValue() {
    this.searchForm.get('from')?.setValue(this.utilityService.getPrevYear(this.searchForm.get('from')?.value));
  }
  private initForm() {
    this.searchForm = this.fb.group({
      statusId: [0],
      serviceNo: [0],
      from: ['', Validators.required],
      to: ['', Validators.required],
    });
  }
  private retriveSelectedItem(orderId: number) {
    this.mainService.getGridItemDetail(orderId).subscribe(result => {
      this.selectedItem = result;
      this.detailComponent.fillInitialValues(result);
    }
    )
  }

}
