import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'back-button',
  imports: [],
  templateUrl: './back-button.component.html',
  styleUrl: './back-button.component.scss'
})
export class BackButtonComponent {
  
  @Output() parentClick = new EventEmitter<any>;

}
