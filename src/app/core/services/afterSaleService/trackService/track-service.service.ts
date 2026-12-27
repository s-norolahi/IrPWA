import { Injectable } from '@angular/core';
import { BaseService } from '../../base.service';
import { HttpClient } from '@angular/common/http';
import { UtilityService } from '../../others/utility/utility.service';
import { EndPoints } from '../../../../shared/constants/EndPoints';
import { TrackServiceGridItem } from '../../../../models/afterSaleService/trackService/TrackSeviceGridItem';
import { DropDownItem } from '../../../../models/shared/dropdownItem';
import { TrackServiceGridItemDetail } from '../../../../models/afterSaleService/trackService/trackServiceGridItemDetail';
import { ModifyNationalCode } from '../../../../models/afterSaleService/trackService/modifyNationalCode';
import { ModifyStatus } from '../../../../models/afterSaleService/trackService/modifyStatus';
import { ModifyPrice } from '../../../../models/afterSaleService/trackService/modifyPrice';
import { ModifyMoreInfo } from '../../../../models/afterSaleService/trackService/modifyMoreInfo';

@Injectable({
  providedIn: 'root'
})

export class TrackServiceService extends BaseService {
  constructor(http: HttpClient, private utilityService: UtilityService) {
    super(http, EndPoints.TRACKSERVICE);
  }
  getGridItems(filterModel: any) {
    return this.getWithParams<TrackServiceGridItem[]>('GridItems', this.utilityService.getQueryParms(filterModel));
  }
  getServiceStatusItems() {
    return this.get<DropDownItem[]>('ServiceStatusItems');
  }
  getServicePendItems() {
    return this.get<DropDownItem[]>('ServicePendItems');
  }
  getWarrantyTypeItems() {
    return this.get<DropDownItem[]>('WarrantyTypeItems');
  }
  getServiceTypeItems() {
    return this.get<DropDownItem[]>('ServiceTypeItems');
  }
  getBrandItems() {
    return this.get<DropDownItem[]>('BrandItems');
  }
  getProductItems(brandId: number) {
    return this.getWithParams<DropDownItem[]>('ProdctItems', this.utilityService.getQueryParms({ id: brandId }));
  }
  getGridItemDetail(svcId: number) {
    return this.getWithParams<TrackServiceGridItemDetail>('gridItemDetail', this.utilityService.getQueryParms({ svcId: svcId }));
  }
  modifyService(model: ModifyStatus) {
    return this.post<any>('ModifyService', model);
  }
  modifyPrice(model: ModifyPrice) {
    return this.put<any>('ModifyPrice', model);
  }
  modifyMoreInfo(model: ModifyMoreInfo) {
    return this.put<any>('ModifyMoreInfo', model);
  }
  modifyNationalCode(model: ModifyNationalCode) {
    return this.put<any>('ModifyNationalCode', model);
  }
  addAttachments(formData: FormData) {
    return this.postFormData<any>('AddAttachments', formData);
  }
  getImage(attachmentId:number,attachmentTypeId:number) {
    return this.getWithParams<any>('GetAttachment', this.utilityService.getQueryParms( {attachmentId:attachmentId,attachmentTypeId:attachmentTypeId}));
  }
  deleteImage(svcId:number,imageTitleId:number) {
    return this.deleteWithParams<any>('DelteAttachment', this.utilityService.getQueryParms( {svcId:svcId,imageTitleId:imageTitleId}));
  }
}