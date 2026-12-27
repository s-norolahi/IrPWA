import { Injectable } from '@angular/core';
import { BaseService } from '../../base.service';
import { HttpClient } from '@angular/common/http';
import { UtilityService } from '../../others/utility/utility.service';
import { EndPoints } from '../../../../shared/constants/EndPoints';
import { DeleteTrackServicePart, TrackServicePart, TrackServicePartCreate } from '../../../../models/afterSaleService/trackService/trackServicePart';
import { OrderPartModalGridItem } from '../../../../models/afterSaleService/order/orderPartModalGridItem';


@Injectable({
  providedIn: 'root'
})


export class PartService extends BaseService {
  constructor(http: HttpClient,private utilityService:UtilityService) {
    super(http, EndPoints.PART);
  } 
  getOrderModalItem(filterModel:any) {
    return this.getWithParams<OrderPartModalGridItem[]>('GetOrderModalItems', this.utilityService.getQueryParms(filterModel));
  }
  getModalItem(filterModel:any) {
    return this.getWithParams<TrackServicePart[]>('GetModalItems', this.utilityService.getQueryParms(filterModel));
  }
  getWaitingModalItem(filterModel:any) {
    return this.getWithParams<TrackServicePart[]>('GetWaitingModalItems', this.utilityService.getQueryParms(filterModel));
  }
  addWarrantyPart(model: TrackServicePartCreate) {
    return this.post('AddWarrantyPart', model);
  }
  addoutWarrantyPart(model: TrackServicePartCreate) {
    return this.post('AddOutWarrantyPart', model);
  }
  addWaitingPart(model: TrackServicePartCreate) {
    return this.post('AddWaitingPart', model);
  }
  deleteWarrantyPart(model: DeleteTrackServicePart) {
    return this.deleteWithParams('DeleteWarrantyPart', this.utilityService.getQueryParms(model));    
  }
  deleteOutWarrantyPart(model: DeleteTrackServicePart) {
    return this.deleteWithParams('DeleteOutWarrantyPart', this.utilityService.getQueryParms(model));
  }
  deleteWaitingPart(model: DeleteTrackServicePart) {
    return this.deleteWithParams('DeleteWaitingPart', this.utilityService.getQueryParms(model));
  }
  
}