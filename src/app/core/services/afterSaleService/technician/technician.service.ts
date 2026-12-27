import { Injectable } from '@angular/core';
import { BaseService } from '../../base.service';
import { UtilityService } from '../../others/utility/utility.service';
import { HttpClient } from '@angular/common/http';
import { EndPoints } from '../../../../shared/constants/EndPoints';
import { TechnicianModalGridItem } from '../../../../models/afterSaleService/technician/technicianModalGridItem';

@Injectable({
  providedIn: 'root'
})

export class TechnicianService extends BaseService {

  constructor(http: HttpClient, private utilityService: UtilityService) {
    super(http, EndPoints.TECHNICIAN);
  }
  // register(model: CreateOrderModel) {
  //   return this.post<any>('Register', model);
  // }
  // getGridItemDetail(orderId: number) {
  //   return this.getWithParams<PartOrderGridItemDetail>('gridItemDetail', this.utilityService.getQueryParms({ orderId: orderId }));
  // }
  getModalItems(filterModel: any) {
    return this.getWithParams<TechnicianModalGridItem[]>('ModalItems', this.utilityService.getQueryParms(filterModel));
  }
  
}
