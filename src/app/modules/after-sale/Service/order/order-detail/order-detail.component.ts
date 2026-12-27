import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { OrderPartModalGridItem } from '../../../../../models/afterSaleService/order/orderPartModalGridItem';
import { ModalContainerComponent } from '../../../../../shared/components/modal-container/modal-container.component';
import { OrderPartModalComponent } from '../modal/order-part-modal/order-part-modal.component';
import { PartService } from '../../../../../core/services/afterSaleService/partService/part.service';
import { ToastService } from '../../../../../core/services/others/toast/toast.service';
import { PartOrderGridItemDetail, PartOrderItem } from '../../../../../models/afterSaleService/order/orderGridItemDetail';
import { PartOrderService } from '../../../../../core/services/afterSaleService/partOrder/part-order.service';
import { ButtonConfig } from '../../../../../models/shared/buttonConfig';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DropDownItem } from '../../../../../models/shared/dropdownItem';
import { BaseService } from '../../../../../core/services/base.service';
import { BaseInfoService } from '../../../../../core/services/afterSaleService/baseInfo/base-info.service';

@Component({
  selector: 'order-detail',
  standalone: false,
  templateUrl: './order-detail.component.html',
  styleUrl: './order-detail.component.scss'
})
export class OrderDetailComponent implements OnInit {
  @ViewChild('partContainer') partContainer!: ModalContainerComponent;
  @ViewChild('partModal') partModal!: OrderPartModalComponent;
  @Output() backToList = new EventEmitter<any>();
  @Input() selectedItem!: PartOrderGridItemDetail;
  @Input() currentOrderId: number = 0;
  form!: FormGroup;
  loading: boolean = false;
  orderTypeList: DropDownItem[] = [];
  partList: PartOrderItem[] = [];
  saveBtnConfig: ButtonConfig = { label: 'ذخیره', class: 'saveBtn' }
  confirmBtnConfig: ButtonConfig = { label: 'تایید', class: 'confirmBtn' }
  cancelBtnConfig: ButtonConfig = { label: 'ابطال', class: 'cancelBtn' }
  constructor(private mainService: PartOrderService, private toastService: ToastService, private fb: FormBuilder, private baseInfoService: BaseInfoService) { }
  ngOnInit(): void {
    this.initForm();
    this.retriveOrderTypeList();

  }
  removeItem(part: PartOrderItem) {
    if (confirm('آیا مطمئن هستید؟'))
      this.mainService.removeItem({ OrderDetailId: part.id, orderId: this.currentOrderId }).subscribe(
        (result: any) => {
          this.toastService.showSuccess(result.data)
          this.partList.splice(this.partList.findIndex(x => x.partNo == part.partNo), 1);
        }
      )
  }
  ModifyItem(part: PartOrderItem) {
    this.partContainer.closeDialog();
    this.mainService.modifyItem({ partNo: part.partNo, qty: part.qty, orderId: this.currentOrderId, OrderDetailId: part.id }).subscribe(
      (result: any) => {
        this.toastService.showSuccess(result.data);
        let finded = this.partList.find(x => x.id == part.id);
        if (finded)
          finded.qty = part.qty
        this.partContainer.closeDialog();
      })
  }
  placePart(part: OrderPartModalGridItem) {
    if (this.isExistPartNo(part))
      return;
    this.addItem({ id: 0, partName: part.partName, partNo: part.partNo, price: part.price, qty: part.qty });
  }

  //#region  change status
  confirm() { debugger; this.mainService.confirm(this.currentOrderId).subscribe((response: any) => { this.toastService.showSuccess(response.message); this.backToList.emit() }) };
  cancel() { debugger; this.mainService.cancel(this.currentOrderId).subscribe((response: any) => { this.toastService.showSuccess(response.message); this.backToList.emit() }) }
  submit() {
    this.form.markAllAsTouched();
    if (!this.form.valid)
      return;
    this.createOrder();
  }
  changeOrderType(orderTypeId: number) {
    this.form.get('serviceNo')?.clearValidators();
    if (orderTypeId == 2)
      this.form.get('serviceNo')?.addValidators([Validators.required])
    this.form.get('serviceNo')?.updateValueAndValidity();
  }
  //#endregion
  showPartModal() {
    this.partContainer.showDialog();
    this.partModal.retriveProductList();
  }
  fillInitialValues(partOrder: PartOrderGridItemDetail) {
    this.selectedItem = partOrder;
    this.partList = partOrder.orderItems;
    console.log(this.partList, 'part list');
  }
  setQty(qty: number, part: PartOrderItem) {
    let foundPart = this.partList.find(x => x.id == part.id);
    if (foundPart)
      foundPart.qty = qty;
  }
  get showSaveBtn(): boolean {
    return (this.currentOrderId == 0);
  }
  get showConfirmCancelBtn(): boolean {
    return this.selectedItem && this.selectedItem.orderStatusId < 2 && this.currentOrderId>0;
  }
  private isExistPartNo(selectedItem: OrderPartModalGridItem): boolean {
    if (this.partList.find(x => x.partNo == selectedItem.partNo) != undefined)
      return true;
    return false;
  }
  private addItem(selectedItem: PartOrderItem) {
    if (this.currentOrderId == 0) {
      this.partList.push(selectedItem);
      return;
    }
    this.mainService.addItem({ partNo: selectedItem.partNo, qty: selectedItem.qty, orderId: this.currentOrderId, }).subscribe(
      (result: any) => {
        this.toastService.showSuccess(result.data)
        this.partList.push(selectedItem);
        this.partContainer.closeDialog();
      })
  }
  private createOrder() {
    const { serviceNo, orderTypeId } = this.form.value;
    this.loading = true;
    this.mainService.register({ serviceNo: serviceNo, orderTypeId: orderTypeId, items: this.partList.map((item) => { return { partNumber: item.partNo, qty: item.qty } }) })
      .subscribe((response: any) => {
        this.toastService.showSuccess(response.message);
        this.loading = false;
        this.form.reset();
        this.backToList.emit();
      })
  }
  private initForm() {
    this.form = this.fb.group({
      orderTypeId: ['', Validators.required],
      serviceNo: [null,],
    })
  }
  private retriveOrderTypeList() {
    this.baseInfoService.getOrderTypeList().subscribe(response => this.orderTypeList = response);
  }

}
