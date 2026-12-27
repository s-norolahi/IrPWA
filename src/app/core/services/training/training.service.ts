import { Injectable } from "@angular/core";
import { BaseService } from "../base.service";
import { HttpClient } from "@angular/common/http";
import { EndPoints } from "../../../shared/constants/EndPoints";
import { PublicTrainingGridItemDto } from "../../../models/training/public-training";
import { UtilityService } from "../others/utility/utility.service";

@Injectable({
    providedIn: 'root'
})


export class TrainingService extends BaseService {
    constructor(http: HttpClient,private utilityService:UtilityService) {
        super(http, EndPoints.TRAINING);
    }
    gridItems(filterModel: any) {
        return this.getWithParams<PublicTrainingGridItemDto[]>('GridItems', this.utilityService.getQueryParms(filterModel));
    }
    setViewd = (id:number) => this.put<string>(`SetViewed/${id}`,'');      
}