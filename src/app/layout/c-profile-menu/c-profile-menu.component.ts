import { Component, Input, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { AuthService } from '../../core/services/auth/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'c-profile-menu',
  imports: [MenuModule, ButtonModule],
  templateUrl: './c-profile-menu.component.html',
  styleUrl: './c-profile-menu.component.scss'
})
export class CProfileMenuComponent implements OnInit {
  items: MenuItem[] | undefined;
  // @Input() brokerName: string = '';  
  constructor(private authService:AuthService) {    
  }
  ngOnInit() {
    this.items = [
      {
        label: 'خروج',
        icon: 'pi pi-upload',
        command: () => this.authService.logout()         
      }
    ];
  }
  
}
