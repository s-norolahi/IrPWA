import { Component, OnInit } from '@angular/core';
import { DropDownItem } from '../../../../models/shared/dropdownItem';
import { PERSIANMONTHLIST } from '../../../../shared/constants/dropdownItems.constant';
import { WalletService } from '../../../../core/services/afterSaleService/wallet/wallet.service';
import { WalletGridItem } from '../../../../models/afterSaleService/wallet/walletGridItem';
import { WalletAccountItem } from '../../../../models/afterSaleService/wallet/walletAccountItem';
import { LoadingService } from '../../../../core/services/others/loading/loading.service';

@Component({
  selector: 'app-wallet-summury',
  standalone: false,
  templateUrl: './wallet-summury.component.html',
  styleUrl: './wallet-summury.component.scss'
})
export class WalletSummuryComponent implements OnInit {
  monthList: DropDownItem[] = PERSIANMONTHLIST;
  yearList:number[]=[];
  list:WalletGridItem[]=[];
  accountList:WalletAccountItem[]=[];
  selectedMonth:number=0;  
  selectedYear:number=0;
  selectedAccount:number=0;
  constructor(private mainService:WalletService,private loadingService: LoadingService,) {    
  }
  ngOnInit(): void {    
    this.setCurrentMonth();
    this.setYearRange();
    this.setCurrentYear();
    this.setAccountList();
  }
  retriveTransactions(accountId:number){
    this.selectedAccount=accountId;
    this.list=[];
    this.loadingService.show();
    this.mainService.getItems(accountId,this.selectedYear,this.selectedMonth).subscribe(response=>{this.list=response;this.loadingService.hide()});
  }
  setAccountList(){
    this.loadingService.show();
    this.mainService.getAccounts().subscribe((response:WalletAccountItem[])=>{this.accountList=response;this.loadingService.hide();});
  }
  private setCurrentMonth(){
    this.mainService.getCurrentMonth().subscribe((response:any)=>this.selectedMonth=response);
  }
  private setCurrentYear(){
    this.mainService.getCurrentYear().subscribe((response:any)=>this.selectedYear=response);
  }
  private setYearRange(){
    this.mainService.getYearRange().subscribe((response:any)=>this.yearList=response);
  }
}
