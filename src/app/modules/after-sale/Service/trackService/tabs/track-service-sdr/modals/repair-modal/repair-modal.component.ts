import { Component, EventEmitter, OnInit, Output, QueryList, ViewChildren } from '@angular/core';
import { Repair } from '../../../../../../../../models/afterSaleService/trackService/sdr';
import { UtilityService } from '../../../../../../../../core/services/others/utility/utility.service';
import { CInputComponent } from '../../../../../../../../shared/components/c-input/c-input.component';
import { CInputNumberComponent } from '../../../../../../../../shared/components/c-input-number/c-input-number.component';
import { FormBuilder, FormGroup } from '@angular/forms';
import { SdrService } from '../../../../../../../../core/services/afterSaleService/trackService/sdrService/sdr.service';
import { ButtonConfig } from '../../../../../../../../models/shared/buttonConfig';

@Component({
  selector: 'repair-modal',
  standalone: false,
  templateUrl: './repair-modal.component.html',
  styleUrl: './repair-modal.component.scss'
})
export class RepairModalComponent implements OnInit {
  @Output() placeInParent = new EventEmitter<Repair>();
  @ViewChildren(CInputNumberComponent) numbers!: QueryList<CInputNumberComponent>;
  searchBtn: ButtonConfig = { label: 'جستجو', theme: 'primary' }
  searchForm!: FormGroup;
  loading: boolean = false;
  currentProductId: number = 0;
  currentSvcId: number = 0;
  repairList: Repair[] = [
    // { id: 1, title: 'تعویض برد', price: 10000, qty: 1, paymentTypeId: 1, paymentType: 'شرکت' },
    // { id: 2, title: 'ایاب ذهاب', price: 15000, qty: 1, paymentTypeId: 1, paymentType: 'مشتری' },
    // { id: 3, title: 'تعویض فیلتر', price: 3500, qty: 1, paymentTypeId: 1, paymentType: 'مشتری' }
  ];
  constructor(private fb: FormBuilder, private sdrService: SdrService) { }
  ngOnInit(): void {
    this.initForm();
  }
  setPaymentType(paymentTypeId: boolean, selectedItem: Repair) {
    let finded = this.repairList.find(x => x.id == selectedItem.id)
    if (finded == undefined)
      return;
    finded.paymentTypeId = (paymentTypeId) ? 1 : 2;
    finded.paymentType = (paymentTypeId) ? 'شرکت' : 'مشتری';
  }
  setQty(qty: number, selectedItem: Repair) {
    let finded = this.repairList.find(x => x.id == selectedItem.id)
    if (finded == undefined)
      return;
    finded.qty = qty;
  }
  addItemToParent(selectedItem: Repair) {
    console.log(selectedItem, 'selected item');

    if (selectedItem.paymentTypeId === undefined || selectedItem.paymentTypeId == 0) {
      selectedItem.paymentTypeId = 1;
      selectedItem.paymentType = 'شرکت';
    }
    this.placeInParent.emit(selectedItem);
  }
  resetModal() {
    this.numbers.forEach((element) => element.reset())
  }
  submitForm() {
    this.searchForm.markAllAsTouched();
    console.log(this.searchForm.value, 'form');
    this.retriveRepairList();
  }
  private initForm() {
    this.searchForm = this.fb.group({
      title: [''],
    });
  }
  retriveRepairList() {
    this.loading = true;
    this.sdrService.getModalItemsRepair({ title: this.searchForm.value.title, productId: this.currentProductId, svcId: this.currentSvcId }).subscribe(response => {
      this.repairList = response;
      this.loading = false;
    })
  }
}
