import { Injectable } from '@angular/core';
import { BaseService } from '../../base.service';
import { UtilityService } from '../../others/utility/utility.service';
import { HttpClient } from '@angular/common/http';
import { EndPoints } from '../../../../shared/constants/EndPoints';
import { DedicationServiceGridItem } from '../../../../models/afterSaleService/dedicationService/dedicationServiceGridItem';
import { CreateOrderModel } from '../../../../models/afterSaleService/order/createOrderModel';
import { DedicateTechnicianToService } from '../../../../models/afterSaleService/dedicationService/dedicateTechnicianToService';

@Injectable({
  providedIn: 'root'
})

export class DedicationServiceService extends BaseService {

  constructor(http: HttpClient, private utilityService: UtilityService) {
    super(http, EndPoints.DEDICATIONSERVICE);
  }
  dedicate(model: DedicateTechnicianToService) {
    return this.put<any>('DedicateTechnician', model);
  }

  getGridItems(filterModel: any) {
    return this.getWithParams<DedicationServiceGridItem[]>('GridItems', this.utilityService.getQueryParms(filterModel));
  }

}
