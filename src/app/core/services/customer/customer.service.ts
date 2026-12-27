import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { UtilityService } from '../others/utility/utility.service';
import { HttpClient } from '@angular/common/http';
import { EndPoints } from '../../../shared/constants/EndPoints';
import { CustomerLookUpDto } from '../../../models/afterSaleService/customer/customerLookUpDto';

@Injectable({
  providedIn: 'root'
})

export class CustomerService extends BaseService {
  constructor(http: HttpClient, private utilityService: UtilityService) {
    super(http, EndPoints.CUSTOMER);
  }
  FindCustomerByMobile(mobile:string) {
    return this.getWithParams<CustomerLookUpDto>('FindCustomerByMobile',this.utilityService.getQueryParms({'mobile':mobile}));
  }
}

