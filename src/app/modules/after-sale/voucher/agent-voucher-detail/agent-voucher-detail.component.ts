import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { VoucherGridItemDetail } from '../../../../models/afterSaleService/voucher/voucherGridItemDetail';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DropDownItem } from '../../../../models/shared/dropdownItem';
import { PAYTYPELIST } from '../../../../shared/constants/dropdownItems.constant';
import { ButtonConfig } from '../../../../models/shared/buttonConfig';
import { BaseInfoService } from '../../../../core/services/afterSaleService/baseInfo/base-info.service';
import { UploaderItem } from '../../../../models/shared/uploaderItem';
import { UtilityService } from '../../../../core/services/others/utility/utility.service';
import { VoucherService } from '../../../../core/services/afterSaleService/voucher/voucher.service';
import { ToastService } from '../../../../core/services/others/toast/toast.service';

@Component({
  selector: 'agent-voucher-detail',
  standalone: false,
  templateUrl: './agent-voucher-detail.component.html',
  styleUrl: './agent-voucher-detail.component.scss'
})
export class AgentVoucherDetailComponent implements OnInit {
  @Output() backToList = new EventEmitter<boolean>();
  @Input() selectedItem!: VoucherGridItemDetail;
  uploaderConfig: UploaderItem = { hasFile: false, title: 'تصویر فیش', titleId: 0, enableDelete: false }
  saveBtn: ButtonConfig = { label: 'ذخیره', theme: 'primary' }
  form!: FormGroup;
  loading: boolean = false;
  payTypeList: DropDownItem[] = PAYTYPELIST;
  bankList: DropDownItem[] = [];
  accountTypeList: DropDownItem[] = [];

  constructor(
    private mainService: VoucherService,
    private fb: FormBuilder,
    private baseInfoService: BaseInfoService,
    private utilityService: UtilityService,
    private toastService: ToastService
  ) {
  }
  ngOnInit(): void {
    this.initForm();
    this.retriveAccuntTypeList();
    this.retriveBankList();
  }
  fillForm(item: VoucherGridItemDetail) {
    this.selectedItem = item;
    this.uploaderConfig.hasFile = (this.selectedItem.factorImage != null);
    this.utilityService.fillForm(this.form, item);
  }
  submitForm() {
    this.form.markAllAsTouched();
    console.log(this.form, 'form');
    if (!this.form.valid)
      return;
    if (!this.selectedItem)
      this.createFactor();
    else
      this.modifyFactor();
  }
  setFactorImage(item: UploaderItem) {
    if (item.file)
      this.form.get('factorImage')?.setValue(item.file);
  }
  showFactorImage(item: any) {
    this.mainService.getImage(this.selectedItem.id).subscribe(response => this.utilityService.showImage(response.fileContents));
  }
  reset() {
    console.log('reset', 'rest');
    this.form.reset();
  }
  setInitialValues(orderNo: string, orderPrice: number) {
    this.form.get('orderNo')?.setValue(orderNo);
    this.form.get('price')?.setValue(orderPrice);
  }
  private createFactor() {
    this.loading = true;
    let createModel = Object.assign(this.form.value);
    createModel.depositDate = this.utilityService.gregurianDateShort(this.form.value.depositDate);
    this.mainService.create(this.utilityService.convertModelToFormData(createModel)).subscribe((response) => {
      this.toastService.showSuccess(response.message);
      this.loading = false;
      this.backToList.emit();
    });
  }
  private modifyFactor() {
    this.loading = true;
    let modifyModel = Object.assign(this.form.value);
    modifyModel.id = this.selectedItem.id;
    modifyModel.depositDate = this.utilityService.gregurianDateShort(this.form.value.depositDate);
    this.mainService.modify(this.utilityService.convertModelToFormData(modifyModel)).subscribe((response) => {
      this.toastService.showSuccess(response.message);
      this.loading = false;
      this.backToList.emit();
    });
  }
  private initForm() {
    this.form = this.fb.group({
      payTypeId: [0, [Validators.required, Validators.min(1)]],
      accountTypeId: [0, [Validators.required, Validators.min(1)]],
      bankId: [0, [Validators.required, Validators.min(1)]],
      voucherName: [''],
      billNo: [''],
      price: [null, [Validators.required, Validators.min(1000)]],
      transNo: [''],
      orderNo: [''],
      depositDate: [null, Validators.required],
      factorImage: ['', Validators.required],
    });
    setTimeout(() => { this.form.get('depositDate')?.patchValue(null); }, 100);
  }

  private retriveAccuntTypeList() {
    this.baseInfoService.getAccountTypeList().subscribe(response => this.accountTypeList = response);
  }
  private retriveBankList() {
    this.baseInfoService.getBankList().subscribe(response => this.bankList = response);
  }
}
