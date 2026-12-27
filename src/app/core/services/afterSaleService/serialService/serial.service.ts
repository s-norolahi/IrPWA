import { Injectable } from '@angular/core';
import { BaseService } from '../../base.service';
import { HttpClient } from '@angular/common/http';
import { UtilityService } from '../../others/utility/utility.service';
import { EndPoints } from '../../../../shared/constants/EndPoints';
import { DynamicInfo } from '../../../../models/shared/dynamicInfo';
import { SerialWarrantyInfo } from '../../../../models/shared/serialWarrantyInfo';

@Injectable({
  providedIn: 'root'
})


export class SerialService extends BaseService {
  constructor(http: HttpClient, private utilityService: UtilityService) {
    super(http, EndPoints.SERIAL);
  }
  getProductModelBySerialNo = (serialNo: string) => this.getWithParams<any>('GetProductModelBySerialNo', this.utilityService.getQueryParms({ serialNo: serialNo }));
  getSerialDynamicInfo = (serialNo: string) => this.getWithParams<DynamicInfo[]>('GetSerialDynamicInfo', this.utilityService.getQueryParms({ serialNo: serialNo }));
  getSerialWarrantyInfo = (serialNo: string) => this.getWithParams<SerialWarrantyInfo>('GetSerialWarrantyInfo', this.utilityService.getQueryParms({ serialNo: serialNo }));
}