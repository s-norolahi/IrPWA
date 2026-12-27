import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { TrackServiceCustomer } from '../../../../../../models/afterSaleService/trackService/trackServiceGridItemDetail';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DropDownItem, NATIONALTYPELIST } from '../../../../../../models/shared/dropdownItem';
import { TrackServiceService } from '../../../../../../core/services/afterSaleService/trackService/track-service.service';
import { ToastService } from '../../../../../../core/services/others/toast/toast.service';

@Component({
  selector: 'track-service-customer',
  standalone: false,
  templateUrl: './track-service-customer.component.html',
  styleUrl: './track-service-customer.component.scss'
})
export class TrackServiceCustomerComponent implements OnInit {
  @Output() hideLoading = new EventEmitter<any>();
  @Input() currentSvcId!: number;
  form!: FormGroup;
  @Input() currentCustomer!: TrackServiceCustomer;
  loading: boolean = false;
  nationalTypeList: DropDownItem[] = NATIONALTYPELIST;
  constructor(private fb: FormBuilder, private mainService: TrackServiceService, private toastService: ToastService) {
  }
  ngOnInit(): void {
    this.initForm();
    //this.form.get('nationalTypeId')?.setValue(1);
  }
  private initForm() {
    this.form = this.fb.group({
      nationalTypeId: ['', Validators.required],
      nationalCode: ['', Validators.required],
    })
  }
  submit() {
    this.form.markAllAsTouched();
    console.log(this.form.value, 'value');
    if (!this.form.valid)
      return;
    this.modifyNationalCode();
    //console.log(this.form, 'form value');
  }
  private modifyNationalCode() {
    this.mainService.modifyNationalCode(
      { svcId: this.currentSvcId, nationalCode: this.form.value.nationalCode, nationalTypeId: this.form.value.nationalTypeId })
      .subscribe((result: any) => { this.toastService.showSuccess(result.data); this.hideLoading.emit() });
  }
}
