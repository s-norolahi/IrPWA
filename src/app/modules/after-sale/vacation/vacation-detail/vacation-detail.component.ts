import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { VacationGridItemDetail } from '../../../../models/afterSaleService/vacation/vacationGridItemDetail';
import { ButtonConfig } from '../../../../models/shared/buttonConfig';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VoucherService } from '../../../../core/services/afterSaleService/voucher/voucher.service';
import { BaseInfoService } from '../../../../core/services/afterSaleService/baseInfo/base-info.service';
import { UtilityService } from '../../../../core/services/others/utility/utility.service';
import { ToastService } from '../../../../core/services/others/toast/toast.service';
import { VacationService } from '../../../../core/services/afterSaleService/vacation/vacation.service';
import { CreateVacationModel } from '../../../../models/afterSaleService/vacation/createVacationModel';

@Component({
  selector: 'vacation-detail',
  standalone: false,
  templateUrl: './vacation-detail.component.html',
  styleUrl: './vacation-detail.component.scss'
})
export class VacationDetailComponent implements OnInit {
  @Output() backToList = new EventEmitter<boolean>();
  @Input() selectedItem!: VacationGridItemDetail | undefined;
  saveBtn: ButtonConfig = { label: 'ذخیره', theme: 'primary' }
  cancelBtn: ButtonConfig = { label: 'ابطال', theme: 'primary' }
  form!: FormGroup;
  loading: boolean = false;
  constructor(private mainService: VacationService,
    private fb: FormBuilder,
    private baseInfoService: BaseInfoService,
    private utilityService: UtilityService,
    private toastService: ToastService) { }

  ngOnInit(): void {
    this.initForm();
  }
  submitForm() {
    this.form.markAllAsTouched();
    console.log(this.form, 'form');
    if (!this.form.valid)
      return;
    if (!this.selectedItem)
      this.createVacation();
  }
  cancelRequest() {
    console.log(this.selectedItem, 'cancel');
    if (this.selectedItem)
      this.mainService.cancel(this.selectedItem?.id).subscribe((response: any) => {
        console.log(response, 'response');
        this.toastService.showSuccess(response.message);
        this.loading = false;
        this.backToList.emit();
      });
  }
  reset() {
    this.form.reset();
    this.selectedItem = undefined;
  }
  fillForm(item: VacationGridItemDetail) {
    this.selectedItem = item;
    this.utilityService.fillForm(this.form, item);
  }
  private createVacation() {
    this.loading = true;
    const { startDate, endDate, description } = this.form.value;
    const createModel: CreateVacationModel = {
      id: 0, description: description,
      startDate: this.utilityService.gregurianDate(startDate),
      endDate: this.utilityService.gregurianDate(endDate),
    }
    console.log(createModel, 'create vacation');
    this.mainService.create(createModel).subscribe((response: any) => {
      this.toastService.showSuccess(response.message);
      this.loading = false;
      this.backToList.emit();
    });
  }
  get DateDiff() {
    const msInOneDay = 1000 * 60 * 60 * 24;
    if (!this.form)
      return `1 روز`
    else {
      const differenceInMs = Math.abs(this.utilityService.gregurianDate(this.form.value.endDate).getTime() - this.utilityService.gregurianDate(this.form.value.startDate).getTime());
      return `${Math.round(differenceInMs / msInOneDay)} روز`;
    }

  }
  private initForm() {
    this.form = this.fb.group({
      startDate: ['', [Validators.required]],
      endDate: ['', [Validators.required]],
      description: [''],
    });
  }
}
