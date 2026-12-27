import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LabelConfig } from '../../../../../models/shared/labelConfig';
import { ButtonConfig } from '../../../../../models/shared/buttonConfig';
import { ProductModelService } from '../../../../../core/services/afterSaleService/productModel/product-model.service';
import { combineLatest, concatMap, debounceTime, forkJoin, map, Observable, switchMap } from 'rxjs';
import { SerialService } from '../../../../../core/services/afterSaleService/serialService/serial.service';
import { RegisterServiceService } from '../../../../../core/services/afterSaleService/registerService/register-service.service';
import { QrScannerComponent } from '../../../../../shared/components/qr-scanner/qr-scanner.component';
import { ModalContainerComponent } from '../../../../../shared/components/modal-container/modal-container.component';
import { ToastService } from '../../../../../core/services/others/toast/toast.service';
import { UtilityService } from '../../../../../core/services/others/utility/utility.service';
import { BaseInfoService } from '../../../../../core/services/afterSaleService/baseInfo/base-info.service';
import { DropDownItem, NATIONALTYPELIST } from '../../../../../models/shared/dropdownItem';
import { CustomerService } from '../../../../../core/services/customer/customer.service';
import { CustomerLookUpDto } from '../../../../../models/afterSaleService/customer/customerLookUpDto';
import { CreateSereviceModel } from '../../../../../models/afterSaleService/registerService/createSereviceModel';
import { RegisterServiceGridItemDetail } from '../../../../../models/afterSaleService/registerService/registerServiceGridItemDetail';

@Component({
  selector: 'register-service',
  standalone: false,
  templateUrl: './register-service.component.html',
  styleUrl: './register-service.component.scss'
})
export class RegisterServiceComponent implements OnInit {
  @Input() selectedItem!: RegisterServiceGridItemDetail;
  @Input() selectedServiceNo: number = 0;
  @Output() backToList=new EventEmitter<any>();
  form!: FormGroup;
  loading: boolean = false;
  lookUpCustomer!: CustomerLookUpDto;
  productLabel: LabelConfig = { title: 'محصول' }
  saveBtn: ButtonConfig = { label: 'ذخیره', theme: 'primary' }
  selectedModel = { name: '', code: '', productName: '' }
  productModelList: any[] = [];
  customerTitleList: DropDownItem[] = [];
  serviceTypeList: DropDownItem[] = [];
  provinceList: DropDownItem[] = [];
  cityList: DropDownItem[] = [];
  productList: DropDownItem[] = [];
  nationalTypeList: DropDownItem[] = NATIONALTYPELIST;
  @ViewChild('qrScanner', { read: QrScannerComponent, static: false }) qrScanner!: QrScannerComponent;
  @ViewChild('scannerContainer') scannerContainer!: ModalContainerComponent;
  constructor(
    private fb: FormBuilder,
    private registerService: RegisterServiceService,
    private baseInfoService: BaseInfoService,
    private serialService: SerialService,
    private toastService: ToastService,
    private productModelService: ProductModelService,
    private utilityService: UtilityService,
    private customerService: CustomerService
  ) { }
  ngOnInit(): void {
    this.fillDropDowns();
    this.initForm();
  }
  submitForm() {
    this.form.markAllAsTouched();
    console.log(this.form.value, 'form');

    if (!this.form.valid)
      return;
    this.createService();
  }

  private createService() {
    this.loading = true;
    const {
      address, cityId, comment, customerTitleId, firstName, lastName, homeTel, mobile, nationalCode, nationalCodeTypeId,
      productId, provinceId, secondHomeTel, secondMobile, serialNumber, serviceTypeId } = this.form.value;
    const model: CreateSereviceModel = {
      address: address,
      cityId: cityId,
      comment: comment,
      customerTitleId: customerTitleId,
      firstName: firstName,
      lastName: lastName,
      homeTel: homeTel,
      mobile: mobile,
      nationalCode: nationalCode,
      nationalCodeTypeId: nationalCodeTypeId,
      productId: productId,
      provinceId: provinceId,
      secondHomeTel: secondHomeTel,
      secondMobile: secondMobile,
      serialNumber: serialNumber,
      serviceTypeId: serviceTypeId,
      modelId: parseInt(this.selectedModel.code),
      customerId: (this.lookUpCustomer && this.lookUpCustomer!==undefined )?this.lookUpCustomer.customerId:0

    }
    //model.customerId = this.lookUpCustomer.customerId;
    this.registerService.register(model).subscribe((response: any) => {
      this.toastService.showSuccess(response.message);
      this.loading = false;
      this.form.reset();
      this.backToList.emit();
    });
  }

  private initForm() {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: [''],
      customerTitleId: [''],
      mobile: ['', [Validators.required, Validators.pattern(/^09\d{9}/g)]],
      homeTel: ['', [Validators.pattern('^[-+]?[0-9]*\.?[0-9]+$')]],
      serialNumber: [''],
      modelId: [this.selectedModel, Validators.required],
      comment: [''],
      provinceId: [''],
      cityId: [''],
      address: ['', [Validators.required]],
      serviceTypeId: ['', [Validators.required, Validators.min(1)]],
      productId: [''],
      secondMobile: [''],
      nationalCodeTypeId: ['',[Validators.required, Validators.min(1)]],
      nationalCode: [''],
      secondHomeTel: [''],

    });
  }
  setProduct(model: any) {
    console.log(model, 'model');
    this.selectedModel = model;
    this.form.get('productId')?.setValue(model.productId);
  }
  openQrCode() {
    this.scannerContainer.showDialog();
    this.qrScanner.toggleScanner();
  }
  getSerialInfo() {
    this.getProductModelBySerialNo(this.form.value.serialNumber);
  }
  getProductModelBySerialNo = (serialNo: string) => {
    if (serialNo == '') return;
    this.serialService.getProductModelBySerialNo(serialNo).subscribe((response) => {
      this.selectedModel.code = response.modelId;
      this.selectedModel.name = response.modelName;
      this.selectedModel.productName = response.productName;
      this.form.get('productId')?.setValue(response.productId);
      this.form.get('warrantyTypeId')?.setValue(response.warrantyTypeId);
    });
  }
  readSerialNo(serial: any) {
    this.form.get('serialNumber')?.setValue(serial);    
    this.scannerContainer.closeDialog();
  }
  clearModel(productId: number) {
    this.selectedModel.code = "";
    this.selectedModel.name = "",
      this.selectedModel.productName = "";
  }
  getModelList = (term: string) => this.productModelService.getAutoCompleteItems(term).pipe(debounceTime(30000)).subscribe(response => this.productModelList = response);

  setServiceTypeValidators(serviceTypeId: number) {
    this.form.get('serialNumber')?.clearValidators();
    this.form.get('nationalCode')?.clearValidators();
    if (serviceTypeId == 3) 
      {
        this.form.get('serialNumber')?.addValidators([Validators.required]);
        this.form.get('nationalCode')?.addValidators([Validators.required]);
      }
    this.form.get('serialNumber')?.updateValueAndValidity();
    this.form.get('nationalCode')?.updateValueAndValidity();
  }
  fillInitialValues(item: RegisterServiceGridItemDetail) {
    this.utilityService.fillForm(this.form, item);
    this.selectedModel.code = item.modelId + '';
    this.selectedModel.name = item.modelCode;
    this.retriveCityList(item.provinceId);
  }
  private fillDropDowns() {
    this.retriveServiceTypeList();
    this.retriveCustomerTitleList();
    this.retriveProvinceList();
    this.retriveProductList();
  }
  private retriveServiceTypeList() {
    this.baseInfoService.getServiceTypeList().subscribe(response => this.serviceTypeList = response);
  }
  private retriveCustomerTitleList() {
    this.baseInfoService.getCustomerTitleList().subscribe(response => this.customerTitleList = response);
  }
  private retriveProvinceList() {
    this.baseInfoService.getProvinceList().subscribe(response => this.provinceList = response);
  }
  private retriveProductList() {
    this.baseInfoService.getProductList().subscribe(response => this.productList = response);
  }
  public retriveCityList(provinceId: number) {
    debugger;
    this.baseInfoService.getCityList(provinceId).subscribe(response => this.cityList = response);
  }
  public findCustomerByMobile(mobile: string) {
    if (mobile == '' || mobile == undefined) {
      this.toastService.showError('موبایل را وارد نمایید');
      return;
    }
    //this.callSequentialApiList(mobile).subscribe(response=>{console.log(response,'response');});
    this.customerService.FindCustomerByMobile(mobile).pipe(
      switchMap((customer) =>
        this.baseInfoService.getCityList(customer.provinceId).pipe(
          map((cityList) => ({ customer, cityList }))
        )
      )
    ).subscribe({
      next: ({ customer, cityList }) => {

        this.fillCustomerInfo(customer, cityList);
      },
      error: (err) => {
        console.error('Error in API calls:', err);
      }
    });
  }
  callSequentialApiList(mobile: string): Observable<any> {
    return this.customerService.FindCustomerByMobile(mobile).pipe(
      concatMap(findedCustomer => { return this.baseInfoService.getCityList(findedCustomer.provinceId) }),
    )
  }
  private fillCustomerInfo(customer: CustomerLookUpDto, cityList: DropDownItem[]) {
    this.lookUpCustomer = customer;
    (this.lookUpCustomer.provinceId);
    this.cityList = cityList;
    const mobile = this.form.get('mobile')?.value;
    this.utilityService.fillForm(this.form, customer);
    this.form.get('mobile')?.setValue(mobile);
  }

  //this.customerService.FindCustomerByMobile(mobile).subscribe(response=>(this.fillCustomerInfo(response)));
  // forkJoin({
  //   customerInfo: this.customerService.FindCustomerByMobile(mobile),
  //   data2: this.baseInfoService.getCityList(provinceId),
  //   data3: this.service3.fetchData()
  // }).subscribe({
  //   next: (results) => {
  //     // All requests are completed
  //     this.processAllData(results);
  //   },
  //   error: (error) => {
  //     // Handle any errors
  //   }
  // });
}
