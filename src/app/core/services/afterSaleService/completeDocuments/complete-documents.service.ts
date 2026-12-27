import { Injectable } from '@angular/core';
import { BaseService } from '../../base.service';
import { UtilityService } from '../../others/utility/utility.service';
import { HttpClient } from '@angular/common/http';
import { EndPoints } from '../../../../shared/constants/EndPoints';

@Injectable({
  providedIn: 'root'
})

export class CompleteDocumentsService extends BaseService {
  constructor(http: HttpClient, private utilityService: UtilityService) {
    super(http, EndPoints.COMPLETEDOCUMENTS);
  }
  modify(formData: FormData) {
    return this.postFormData<any>('Modify', formData);
  }
  getImage(attachmentTypeId: number) {
    return this.getWithParams<any>('GetAttachment', this.utilityService.getQueryParms({ attachmentTypeId: attachmentTypeId }));
  }
  deleteImage(attachmentTypeId: number) {
    return this.deleteWithParams<any>('DelteAttachment', this.utilityService.getQueryParms({ attachmentTypeId: attachmentTypeId }));
  }
}