import { Component, Input, OnInit } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { SidebarModule } from 'primeng/sidebar';
import { AuthService } from '../../core/services/auth/auth-service';
import { CommonModule } from '@angular/common';
import { environment } from '../../../environments/environment.development';
@Component({
  selector: 'app-sidebar',
  imports: [SidebarModule, ButtonModule, AvatarModule, CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent implements OnInit{
  @Input() sidebarVisible: boolean = false;
  isServiceSubMenuOpen: boolean = false;
  appName: string = environment.appName;
  onlineStatus: string = 'آفلاین'
  constructor(private authService: AuthService) { console.log(this.authService.getCurrentUser(), 'display name') }
  public ngOnInit(): void {
    this.updateOnlineStatus();
    window.addEventListener('online',  this.updateOnlineStatus.bind(this));
    window.addEventListener('offline', this.updateOnlineStatus.bind(this));
  }
  signOut() {
    this.authService.logout();
  }
  isFranchiseSubMenuOpen = false;
  toggleFranchiseSubMenu() {
    this.isFranchiseSubMenuOpen = !this.isFranchiseSubMenuOpen; // تغییر وضعیت ساب منو
  }
  toggleServiceSubMenu() {
    this.isServiceSubMenuOpen = !this.isServiceSubMenuOpen;
  }
  get currentUserDisplayName(): string {
    return (this.authService.getCurrentUser().displayname);
  }
  private updateOnlineStatus(): void {
    this.onlineStatus = (window.navigator.onLine)?'آنلاین':'آفلاین';
    console.info(`isOnline=[${this.onlineStatus}]`);
  }
  get version(){
    return `V@${environment.version}`
  }

}
