import { Injectable } from '@angular/core';
import { BaseService } from '../../base.service';
import { UtilityService } from '../../others/utility/utility.service';
import { HttpClient } from '@angular/common/http';
import { EndPoints } from '../../../../shared/constants/EndPoints';
import { CreateSereviceModel } from '../../../../models/afterSaleService/registerService/createSereviceModel';
import { RegisterServiceGridItemDetail } from '../../../../models/afterSaleService/registerService/registerServiceGridItemDetail';
import { RegisterServiceGridItem } from '../../../../models/afterSaleService/registerService/registerServiceGridItem';

@Injectable({
  providedIn: 'root'
})

export class RegisterServiceService extends BaseService {

  constructor(http: HttpClient,private utilityService:UtilityService) {
    super(http, EndPoints.REGISTERSERVICE);
  } 
  register(model: CreateSereviceModel) {
    return this.post<any>('RegisterService', model);
  }
  getGridItemDetail(svcId: number) {
    return this.getWithParams<RegisterServiceGridItemDetail>('gridItemDetail', this.utilityService.getQueryParms({ svcId: svcId }));
  }
  getGridItems(filterModel: any) {
    return this.getWithParams<RegisterServiceGridItem[]>('GridItems', this.utilityService.getQueryParms(filterModel));
  }
}