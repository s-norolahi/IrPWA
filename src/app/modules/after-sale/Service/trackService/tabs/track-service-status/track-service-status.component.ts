import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { DropDownItem } from '../../../../../../models/shared/dropdownItem';
import { TrackServiceService } from '../../../../../../core/services/afterSaleService/trackService/track-service.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductModelService } from '../../../../../../core/services/afterSaleService/productModel/product-model.service';
import { debounceTime } from 'rxjs';
import { TrackServiceStatus } from '../../../../../../models/afterSaleService/trackService/trackServiceGridItemDetail';
import { UtilityService } from '../../../../../../core/services/others/utility/utility.service';
import { SerialService } from '../../../../../../core/services/afterSaleService/serialService/serial.service';
import { ModalContainerComponent } from '../../../../../../shared/components/modal-container/modal-container.component';
import { DynamicInfo } from '../../../../../../models/shared/dynamicInfo';
import { ToastService } from '../../../../../../core/services/others/toast/toast.service';
import { ModifyStatus } from '../../../../../../models/afterSaleService/trackService/modifyStatus';
import { QrScannerComponent } from '../../../../../../shared/components/qr-scanner/qr-scanner.component';

@Component({
  selector: 'track-service-status',
  standalone: false,
  templateUrl: './track-service-status.component.html',
  styleUrl: './track-service-status.component.scss'
})
export class TrackServiceStatusComponent implements OnInit {
  @Output() hideLoading = new EventEmitter<any>();
  @Output() changeProductId = new EventEmitter<number>(); /*ارسال محصول به کامپوننت پدر*/
  @Output() afterSave = new EventEmitter<number>();/*ارسال وضعیت به کامپوننت پدر*/
  @ViewChild('dynamicInfoModalContainer') dynamicInfoModalContainer!: ModalContainerComponent;
  @ViewChild('qrScanner', { read: QrScannerComponent, static: false }) qrScanner!: QrScannerComponent;
  @ViewChild('scannerContainer') scannerContainer!: ModalContainerComponent;
  dynamicInfo: DynamicInfo[] = [];
  selectedItem!: TrackServiceStatus;
  serviceTypeList: DropDownItem[] = [];
  brandList: DropDownItem[] = [];
  productList: DropDownItem[] = [];
  pendList: DropDownItem[] = [{ label: '---', value: 0 }];
  warrantyTypeList: DropDownItem[] = [];
  statusList: DropDownItem[] = [];
  productModelList: any[] = [];
  form!: FormGroup;
  isOutSerial: boolean = false;

  selectedModel = { name: '', code: '', productName: '' };
  constructor(
    private trackService: TrackServiceService,
    private serialService: SerialService,
    private productModelService: ProductModelService,
    private fb: FormBuilder,
    private utility: UtilityService,
    private toastService: ToastService

  ) { }
  ngOnInit(): void {
    this.fillDropDowns();
    this.initForm();
    this.isOutSerial = false;

  }

  private initForm() {
    this.form = this.fb.group({
      serviceTypeId: ['', Validators.required],
      brandId: ['', Validators.required],
      productId: ['', Validators.required],
      modelId: ['', Validators.required],
      serialNo: [''],
      statusId: ['', Validators.required],
      warrantyTypeId: ['', Validators.required],
      serialNumber: [''],
      outSerialNumber: [''],
      chimenySerialNumber: [''],
      technicianComment: [''],
      pendId: [''],
    })
  }
  submit() {
    this.form.markAllAsTouched();
    if (!this.form.valid)
      return;
    this.modifyStatus();
  }
  getModelList = (term: string) => this.productModelService.getAutoCompleteItemsByProductId(this.selectedItem.productId ?? 0, term).pipe(debounceTime(30000)).subscribe(response => this.productModelList = response);
  sendProductIdToParent = (productId: number) => this.changeProductId.emit(productId);
  setProduct(model: any) {
    console.log(model, 'model....');
    this.selectedModel.code = model.code;
    this.selectedModel.name = model.name;
  }
  getSerialInfo() {
    this.getProductModelBySerialNo(this.form.value.serialNumber)
  }
  getOutSerialInfo() {
    this.getProductModelBySerialNo(this.form.value.outSerialNumber)
  }
  getSerialDynamicInfo() {
    this.getDynamicInfo(this.form.value.serialNumber)
  }
  getOutSerialDynamicInfo() {
    this.getDynamicInfo(this.form.value.outSerialNumber)
  }
  fillForm() {
    this.retriveProductItems(this.selectedItem.brandId);
    this.utility.fillForm(this.form, this.selectedItem);
    this.selectedModel.code = this.selectedItem.modelCode;
    this.selectedModel.name = this.selectedItem.modelCode;
  }
  refreshValidators() {
    this.utility.setValidation(this.form.get('modelId'), [Validators.required]);
    this.clearValidations();
    if (this.form.value.statusId == 4)
      this.setCloseStatusValidations();
    if (this.form.value.statusId == 5)
      this.utility.clearValidation(this.form.get('modelId'));


  }
  openQrCode(isOutSerial: boolean) {
    isOutSerial = isOutSerial
    this.scannerContainer.showDialog();
    this.qrScanner.toggleScanner();
  }
  fillDropDowns() {
    this.retriveServiceStatusItems();
    this.retriveServicePendItems();
    this.retriveWarrantyTypeItems();
    this.retrivServiceTypeItems();
    this.retriveBrandItems();
  }
  readSerialNo(serial: any) {
    (!this.isOutSerial) ? this.form.get('serialNumber')?.setValue(serial) : this.form.get('outSerialNumber')?.setValue(serial);
    this.scannerContainer.closeDialog();
  }
  public retriveProductItems(brandId: number) {
    this.trackService.getProductItems(brandId).subscribe(response => this.productList = response);
  }
  private retriveServicePendItems() {
    this.trackService.getServicePendItems().subscribe(response => this.pendList = this.pendList.concat(response));
  }
  private retriveWarrantyTypeItems() {
    this.trackService.getWarrantyTypeItems().subscribe(response => this.warrantyTypeList = response);
  }
  private retriveServiceStatusItems() {
    this.trackService.getServiceStatusItems().subscribe(response => this.statusList = response);
  }
  private retrivServiceTypeItems() {
    this.trackService.getServiceTypeItems().subscribe(response => this.serviceTypeList = response);
  }
  private retriveBrandItems() {
    this.trackService.getBrandItems().subscribe(response => this.brandList = response);
  }
  private modifyStatus() {
    const formValue = this.form.value;
    const modifyStatus: ModifyStatus = {
      model: this.selectedModel.name??"_",
      outSerialNumber: formValue.outSerialNumber,
      pendId: formValue.pendId,
      productID: formValue.productId,
      serialNumber: formValue.serialNumber,
      serviceTypeId: formValue.serviceTypeId,
      svcId: this.selectedItem.svcId,
      statusId: formValue.statusId,
      warrantyTypeId: formValue.warrantyTypeId,
      technicianRemark: formValue.technicianComment,
    }
    console.log(modifyStatus,'modify');    
    this.trackService.modifyService(modifyStatus).subscribe((response: any) => {
      this.toastService.showSuccess(response.data);
      this.afterSave.emit(formValue.statusId);
      this.hideLoading.emit();
    });
  }
  private getProductModelBySerialNo = (serialNo: string) => {
    if (serialNo == '') return;
    this.serialService.getProductModelBySerialNo(serialNo).subscribe((response) => {
      this.selectedModel.code = response.modelId;
      this.selectedModel.name = response.modelName;
      this.selectedModel.productName = response.productName;
      this.form.get('brandId')?.setValue(response.brandId);
      this.form.get('productId')?.setValue(response.productId);
      this.form.get('warrantyTypeId')?.setValue(response.warrantyTypeId);
    });
  }
  private getDynamicInfo = (serialNo: string) => {
    this.dynamicInfo = [];
    if (serialNo == '') return;
    this.serialService.getSerialDynamicInfo(serialNo).subscribe((response) => {
      console.log(response, 'response');
      this.dynamicInfo = response;
      this.dynamicInfoModalContainer.showDialog();
    });
  }
  private clearValidations() {
    const fields: string[] = ['serialNumber', 'outSerialNumber', 'warrantyTypeId']
    fields.forEach(element => {
      this.utility.clearValidation(this.form.get(element));
    });
  }
  private setCloseStatusValidations() {
    this.utility.setValidation(this.form.get('serialNumber'), [Validators.required]);
    this.utility.setValidation(this.form.get('warrantyTypeId'), [Validators.required, Validators.min(1)]);
    /*سرویس نصب*/
    // if (this.form.value.serviceTypeId == 3)
    //   this.utility.setValidation(this.form.get('outSerialNumber'), [Validators.required]);
  }

}

