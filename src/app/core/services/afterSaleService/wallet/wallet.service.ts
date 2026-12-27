import { Injectable } from '@angular/core';
import { BaseService } from '../../base.service';
import { UtilityService } from '../../others/utility/utility.service';
import { HttpClient } from '@angular/common/http';
import { EndPoints } from '../../../../shared/constants/EndPoints';
import { WalletGridItem } from '../../../../models/afterSaleService/wallet/walletGridItem';
import { WalletAccountItem } from '../../../../models/afterSaleService/wallet/walletAccountItem';

@Injectable({
  providedIn: 'root'
})

export class WalletService extends BaseService {
  constructor(http: HttpClient, private utilityService: UtilityService) {
    super(http, EndPoints.WALLET);
  }
  getCurrentMonth = () => this.get<any>('CurrentMonth');
  getCurrentYear = () => this.get<any>('CurrentYear');
  getYearRange = () => this.get<any>('YearRange');
  getItems = (accountId: number, year: number, month: number) => this.getWithParams<WalletGridItem[]>('GridItems',
    this.utilityService.getQueryParms({ accountId: accountId, year: year, month: month }));
  getAccounts = () => this.get<WalletAccountItem[]>('Accounts');


}