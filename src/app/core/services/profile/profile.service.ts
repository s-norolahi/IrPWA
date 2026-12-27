import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { HttpClient } from '@angular/common/http';
import { EndPoints } from '../../../shared/constants/EndPoints';
import { UtilityService } from '../others/utility/utility.service';
import { ProfileComplete } from '../../../models/documentation/profile-complete';

@Injectable({
  providedIn: 'root'
})

export class ProfileService extends BaseService {
  constructor(http: HttpClient, private utilityService: UtilityService) {
    super(http, EndPoints.PROFILE);
  }  
  modify = (formData: FormData) => this.postFormData<any>('Modify', formData);
  detail = () => this.get<any>('Detail');
  completeDetail = () => this.get<ProfileComplete>('CompleteDetail');
}
