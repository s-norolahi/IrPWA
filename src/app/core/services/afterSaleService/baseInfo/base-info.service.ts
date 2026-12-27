import { Injectable } from '@angular/core';
import { BaseService } from '../../base.service';
import { UtilityService } from '../../others/utility/utility.service';
import { HttpClient } from '@angular/common/http';
import { EndPoints } from '../../../../shared/constants/EndPoints';
import { DropDownItem } from '../../../../models/shared/dropdownItem';

@Injectable({
  providedIn: 'root'
})


export class BaseInfoService extends BaseService {
  constructor(http: HttpClient, private utilityService: UtilityService) {
    super(http, EndPoints.BASEINFO);
  }
  getServiceTypeList() {
    return this.get<DropDownItem[]>('ServiceTypeList');
  }
  getProductList() {
    return this.get<DropDownItem[]>('ProductList');
  }
  getProvinceList() {
    return this.get<DropDownItem[]>('ProvinceList');
  }
  getCustomerTitleList() {
    return this.get<DropDownItem[]>('CustomerTitleList');
  }
  getOrderTypeList() {
    return this.get<DropDownItem[]>('OrderTypeList');
  }
  getOrderStatusList() {
    return this.get<DropDownItem[]>('OrderStatusList');
  }  
  getCityList(provinceId:number) {
    return this.getWithParams<DropDownItem[]>('CityList',this.utilityService.getQueryParms({'provinceId':provinceId}));
  }
  getPayTypeList() {
    return this.get<DropDownItem[]>('PayTypeList');
  }
  getVoucherStatusList() {
    return this.get<DropDownItem[]>('VoucherStatus');
  }
  getAccountTypeList() {
    return this.get<DropDownItem[]>('AccountTypeList');
  }
  getBankList() {
    return this.get<DropDownItem[]>('BankList');
  }
}