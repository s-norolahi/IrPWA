import { Injectable } from '@angular/core';
import { BaseService } from '../../base.service';
import { HttpClient } from '@angular/common/http';
import { UtilityService } from '../../others/utility/utility.service';
import { EndPoints } from '../../../../shared/constants/EndPoints';
import { CreateSereviceModel } from '../../../../models/afterSaleService/registerService/createSereviceModel';
import { CreateOrderModel } from '../../../../models/afterSaleService/order/createOrderModel';
import { PartOrderGridItemDetail } from '../../../../models/afterSaleService/order/orderGridItemDetail';
import { PartOrderGridItem } from '../../../../models/afterSaleService/order/orderGridItem';
import { AddOrderItem, EditOrderItem, RemoveOrderItem } from '../../../../models/afterSaleService/order/orderPart';

@Injectable({
  providedIn: 'root'
})

export class PartOrderService extends BaseService {

  constructor(http: HttpClient, private utilityService: UtilityService) {
    super(http, EndPoints.PARTORDER);
  }
  register(model: CreateOrderModel) {
    return this.post<any>('Register', model);
  }
  getGridItemDetail(orderId: number) {
    return this.getWithParams<PartOrderGridItemDetail>('gridItemDetail', this.utilityService.getQueryParms({ orderId: orderId }));
  }
  getGridItems(filterModel: any) {
    return this.getWithParams<PartOrderGridItem[]>('GridItems', this.utilityService.getQueryParms(filterModel));
  }
  addItem(model: AddOrderItem) {
    return this.post<any>('AddItem', model);
  }
  modifyItem(model: EditOrderItem) {
    return this.put<any>('ModifyItem', model);
  }
  removeItem(model: RemoveOrderItem) {
    return this.deleteWithParams<any>('RemoveItem', this.utilityService.getQueryParms(model));
  }
  confirm(orderId:number) {
    return this.putWithParam<any>('Confirm', orderId);
  }
  cancel(orderId:number) {
    return this.putWithParam<any>('Cancel', orderId);
  }
}