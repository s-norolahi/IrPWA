import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { HttpClient } from '@angular/common/http';
import { EndPoints } from '../../../shared/constants/EndPoints';
import { UtilityService } from '../others/utility/utility.service';

@Injectable({
  providedIn: 'root'
})


export class TechContractService extends BaseService {
  constructor(http: HttpClient,private utilityService:UtilityService) {
    super(http, EndPoints.TECH_CONTRACT);
  }
  add = (formData: FormData) => this.postFormData<any>('', formData);
  getCode = () => this.post<any>('Code', {});
  verifyCode = (code: string) => this.post<any>(`Verify/${code}`, {});
  getSpeech = () => this.get<any>('Speech');
  getContent() {
    const currentYear = 1405//this.utilityService.getCurrentYear();
    // alert(currentYear);
    return this.getWithParams<any>('Content', this.utilityService.getQueryParms({ year: currentYear }));
  }
}