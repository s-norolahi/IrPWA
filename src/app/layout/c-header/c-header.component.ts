import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ToolbarModule } from 'primeng/toolbar'; // Import this

import { AvatarModule } from 'primeng/avatar'; 
import { AuthService } from '../../core/services/auth/auth-service';
import { environment } from '../../../environments/environment.development';


@Component({
  selector: 'c-header',
  imports: [ButtonModule,ToolbarModule,AvatarModule],
  templateUrl: './c-header.component.html',
  styleUrl: './c-header.component.scss'
})
export class CHeaderComponent {
  
  @Output() menuClick = new EventEmitter<any>;  
  currentUser:any;
  appName:string=environment.appName;
  constructor(authService:AuthService) {        
    this.currentUser=authService.getCurrentUser();
  }
 
 
}
