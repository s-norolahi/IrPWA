import { Injectable } from '@angular/core';
import { BaseService } from '../../base.service';
import { UtilityService } from '../../others/utility/utility.service';
import { HttpClient } from '@angular/common/http';

import { EndPoints } from '../../../../shared/constants/EndPoints';
import { VoucherGridItemDetail } from '../../../../models/afterSaleService/voucher/voucherGridItemDetail';
import { VoucherGridItem } from '../../../../models/afterSaleService/voucher/voucherGridItem';



@Injectable({
  providedIn: 'root'
})

export class VoucherService extends BaseService {
  constructor(http: HttpClient, private utilityService: UtilityService) {
    super(http, EndPoints.VOUCHER);
  }
  getItems = (filterModel: any) => this.getWithParams<VoucherGridItem[]>('GridItems', this.utilityService.getQueryParms(filterModel));
  getItemDetail = (id: number) => this.getWithParams<VoucherGridItemDetail>('ItemDetail', this.utilityService.getQueryParms({ id: id }));
  create = (formData: FormData) => this.postFormData<any>('Create', formData);
  modify = (formData: FormData) => this.postFormData<any>('Modify', formData);
  getImage = (id: number) => this.getWithParams<any>('Attachment', this.utilityService.getQueryParms({ id: id }));
}