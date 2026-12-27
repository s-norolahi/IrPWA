
import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { DashboardService } from '../../../core/services/afterSaleService/dashboardService/dashboard.service';
import { UnreadCount, UnreadType } from '../../../models/afterSaleService/Dashboard/unreadCount';

@Component({
  selector: 'app-main-dashboard',
  standalone: false,
  templateUrl: './main-dashboard.component.html',
  styleUrl: './main-dashboard.component.scss'
})
export class MainDashboardComponent implements OnInit {
  list: UnreadCount[] = [
    { type: UnreadType.AddressAllocation, count: 0 },
    { type: UnreadType.TrackService, count: 0 },    
    { type: UnreadType.Order, count: 0 },
    { type: UnreadType.Voucher, count: 0 },
    { type: UnreadType.News, count: 0 }
  ]
  constructor(private mainService: DashboardService) {
  }
  ngOnInit(): void {
    this.mainService.getUnreadItems().subscribe(response => this.list = response)
  }
  get trackServiceCount() { return this.list.find(item => item.type == UnreadType.TrackService)?.count; }
  get addressCount() { return this.list.find(item => item.type == UnreadType.AddressAllocation)?.count; }
  get orderCount() { return this.list.find(item => item.type == UnreadType.Order)?.count; }
  get voucherCount() { return this.list.find(item => item.type == UnreadType.Voucher)?.count; }
  get newsCount() { return this.list.find(item => item.type == UnreadType.News)?.count; }
}

