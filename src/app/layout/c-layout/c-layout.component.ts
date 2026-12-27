import { Component } from '@angular/core';
import { CHeaderComponent } from '../c-header/c-header.component';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'c-layout',
  imports: [CHeaderComponent, SidebarComponent],
  templateUrl: './c-layout.component.html',
  styleUrl: './c-layout.component.scss'
})
export class CLayoutComponent {
  sidebarVisible: boolean = false;
  showSidebar() {
    this.sidebarVisible = false;
    setTimeout(() => { this.sidebarVisible = true; }, 100);
  }
}
