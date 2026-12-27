import { Injectable } from '@angular/core';
import { BaseService } from '../../base.service';
import { HttpClient } from '@angular/common/http';
import { EndPoints } from '../../../../shared/constants/EndPoints';
import { UtilityService } from '../../others/utility/utility.service';

@Injectable({
  providedIn: 'root'
})
export class ProductModelService extends BaseService {
  constructor(http: HttpClient, private utilityService: UtilityService) {
    super(http, EndPoints.PRODUCTMODEL);
  }
  getAutoCompleteItems = (term: string) => this.getWithParams<any>('GetAutoCompleteItems', this.utilityService.getQueryParms({ term: term }));
  getAutoCompleteItemsByProductId = (productId:number,term: string) => this.getWithParams<any>('GetAutoCompleteItemsByProductId', this.utilityService.getQueryParms({ productId:productId,term: term }));

}