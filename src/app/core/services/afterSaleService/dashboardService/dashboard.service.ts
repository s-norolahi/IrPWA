import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from '../../base.service';
import { UtilityService } from '../../others/utility/utility.service';
import { EndPoints } from '../../../../shared/constants/EndPoints';
import { UnreadCount } from '../../../../models/afterSaleService/Dashboard/unreadCount';

@Injectable({
  providedIn: 'root'
})


export class DashboardService extends BaseService {
  constructor(http: HttpClient, private utilityService: UtilityService) {
    super(http, EndPoints.DASHBOARD);
  }
  getUnreadItems = () => this.get<UnreadCount[]>('UnreadItems');  
}