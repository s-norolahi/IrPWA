import { Component } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'c-footer',
  imports: [CommonModule],
  templateUrl: './c-footer.component.html',
  styleUrl: './c-footer.component.scss'
})
export class CFooterComponent {
  selecterMenu:number=2;
  constructor(private router: Router,) {}
    
  redirectToLms(){    
    this.router.navigate(['/dashboard/lmsDashboard']);
  }
  redirectToAfterSale(){    
    this.router.navigate(['dashboard']);
  }
  redirectToProfile(){    
    this.router.navigate(['/account/profile']);
  }
  
 
}
