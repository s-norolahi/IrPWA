import { Injectable } from '@angular/core';
import { BaseService } from '../../base.service';
import { UtilityService } from '../../others/utility/utility.service';
import { HttpClient } from '@angular/common/http';
import { EndPoints } from '../../../../shared/constants/EndPoints';
import { VacationGridItem } from '../../../../models/afterSaleService/vacation/vacationGridItem';
import { VacationGridItemDetail } from '../../../../models/afterSaleService/vacation/vacationGridItemDetail';
import { CreateVacationModel } from '../../../../models/afterSaleService/vacation/createVacationModel';

@Injectable({
  providedIn: 'root'
})

export class VacationService extends BaseService {
  constructor(http: HttpClient, private utilityService: UtilityService) {
    super(http, EndPoints.VACATION);
  }
  getItems = (filterModel: any) => this.getWithParams<VacationGridItem[]>('GridItems', this.utilityService.getQueryParms(filterModel));
  getItemDetail = (id: number) => this.getWithParams<VacationGridItemDetail>('ItemDetail', this.utilityService.getQueryParms({ id: id }));
  create = (formData: CreateVacationModel) => this.post<any>('Create', formData);
  cancel = (id:number) => this.putWithParam<any>('Cancel', id);  
}

//6037697428928706  رضا ابراهیمی