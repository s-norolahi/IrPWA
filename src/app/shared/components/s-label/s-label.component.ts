import { CommonModule } from '@angular/common';
import { Component, Input, input } from '@angular/core';

@Component({
  selector: 's-label',
  imports: [CommonModule],
  templateUrl: './s-label.component.html',
  styleUrl: './s-label.component.scss'
})
export class SLabelComponent {
@Input() title!:string
@Input() value!:string | number |undefined
@Input() isDecimal:boolean=false;
}
