import { Injectable } from '@angular/core';
import { BaseService } from '../../../base.service';
import { UtilityService } from '../../../others/utility/utility.service';
import { HttpClient } from '@angular/common/http';
import { EndPoints } from '../../../../../shared/constants/EndPoints';
import { CreateSdr, Defect, DeleteSdr, Repair, Symptom } from '../../../../../models/afterSaleService/trackService/sdr';

@Injectable({
  providedIn: 'root'
})

export class SdrService extends BaseService {
  constructor(http: HttpClient,private utilityService:UtilityService) {
    super(http, EndPoints.SDR);
  } 
  getModalItemsRepair(filterModel:any) {
    return this.getWithParams<Repair[]>('GetModalItemsRepair', this.utilityService.getQueryParms(filterModel));
  }
  getModalItemsDefect(filterModel:any) {
    return this.getWithParams<Defect[]>('GetModalItemsDefect', this.utilityService.getQueryParms(filterModel));
  }
  getModalItemsSymptom(filterModel:any) {
    return this.getWithParams<Symptom[]>('GetModalItemsSymptom', this.utilityService.getQueryParms(filterModel));
  }
  addSymptom(model: CreateSdr) {
    return this.post('AddSymptom', model);
  }
  addDefect(model: CreateSdr) {
    return this.post('AddDefect', model);
  }
  addRepair(model: CreateSdr) {
    return this.post('AddRepair', model);
  }
  deleteSymptom(model: DeleteSdr) {
    return this.deleteWithParams('DeleteSymptom', this.utilityService.getQueryParms(model));    
  }
  deleteDefect(model: DeleteSdr) {
    return this.deleteWithParams('DeleteDefect', this.utilityService.getQueryParms(model));
  }
  deleteRepair(model: DeleteSdr) {
    return this.deleteWithParams('DeleteRepair', this.utilityService.getQueryParms(model));
  }
}