import { Injectable } from '@angular/core';
import { BaseService } from '../../base.service';
import { UtilityService } from '../../others/utility/utility.service';
import { HttpClient } from '@angular/common/http';
import { EndPoints } from '../../../../shared/constants/EndPoints';
import { PartOrderGridItem } from '../../../../models/afterSaleService/order/orderGridItem';
import { AgentLetterTypeGridItem } from '../../../../models/afterSaleService/agentLetterType/agentLetterTypeGridItem';

@Injectable({
  providedIn: 'root'
})


export class AgentLetterTypeService extends BaseService {
  constructor(http: HttpClient, private utilityService: UtilityService) {
    super(http, EndPoints.AGENT_LETTER_TYPE);
  }
  getGridItems() {
    return this.get<AgentLetterTypeGridItem[]>('');
  }
  getGridItemsForContract() {
    return this.get<AgentLetterTypeGridItem[]>('Contract');
  }
  modify(formData: FormData) {
    return this.postFormData<any>('', formData);
  }
  getImage(typeId: number) {
    return this.getWithParams<any>('Attachment', this.utilityService.getQueryParms({ typeId: typeId }));
  }
  deleteImage(attachmentTypeId: number) {
    return this.deleteWithParams<any>('DelteAttachment', this.utilityService.getQueryParms({ attachmentTypeId: attachmentTypeId }));
  }
}