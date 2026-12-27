import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UtilityService } from '../../../../../../core/services/others/utility/utility.service';
import { ToastService } from '../../../../../../core/services/others/toast/toast.service';
import { ModifyStatus } from '../../../../../../models/afterSaleService/trackService/modifyStatus';
import { ModifyPrice } from '../../../../../../models/afterSaleService/trackService/modifyPrice';
import { TrackServiceService } from '../../../../../../core/services/afterSaleService/trackService/track-service.service';
import { TrackServicePrice } from '../../../../../../models/afterSaleService/trackService/trackServiceGridItemDetail';

@Component({
  selector: 'app-track-service-prices',
  standalone:false,
  templateUrl: './track-service-prices.component.html',
  styleUrl: './track-service-prices.component.scss'
})
export class TrackServicePricesComponent implements OnInit {
  @Output() hideLoading = new EventEmitter<any>();
  form!: FormGroup;
  @Input() currentSvcId:number=0;
  @Input() selectedItem!:TrackServicePrice;
  constructor(private fb: FormBuilder,
    private utility: UtilityService,
    private trackService: TrackServiceService,
    private toastService: ToastService) {
  }
  ngOnInit(): void {
    this.initForm();
  }
  private initForm() {
    this.form = this.fb.group({
      outWarrantyOther: ['', Validators.required],
      outWarrantyDiscount: [''],
      otherComment: [''],
    })
  }
  submit() {
    this.form.markAllAsTouched();
    console.log(this.form.value, 'form value');
    if (!this.form.valid)
      return;
    this.modifyPrice();
  }
  fillForm(initialValues:TrackServicePrice){
    this.selectedItem=initialValues;
    this.utility.fillForm(this.form, initialValues);
  } 
  private modifyPrice() {
    const formValue = this.form.value;
    const modifyPrice: ModifyPrice = {
      otherComment:formValue.otherComment,
      outWarrantyDiscount:formValue.outWarrantyDiscount,
      outWarrantyOther:formValue.outWarrantyOther,
      svcId:this.currentSvcId
    }
    this.trackService.modifyPrice(modifyPrice).subscribe((response: any) => {this.toastService.showSuccess(response.data);this.hideLoading.emit()});
  }
}
