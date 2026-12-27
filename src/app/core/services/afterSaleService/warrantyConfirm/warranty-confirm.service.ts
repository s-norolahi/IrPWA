import { Injectable } from '@angular/core';
import { BaseService } from '../../base.service';
import { UtilityService } from '../../others/utility/utility.service';
import { HttpClient } from '@angular/common/http';
import { EndPoints } from '../../../../shared/constants/EndPoints';
import { WalletGridItem } from '../../../../models/afterSaleService/wallet/walletGridItem';
import { KeyPair } from '../../../../models/shared/keyPair';

@Injectable({
  providedIn: 'root'
})


export class WarrantyConfirmService extends BaseService {
  constructor(http: HttpClient, private utilityService: UtilityService) {
    super(http, EndPoints.WARRANTYCONFIRM);
  }  
  getItems = (from:string,to: string) => this.getWithParams<KeyPair[]>('GridItems',this.utilityService.getQueryParms({from:from,to:to}));   
}