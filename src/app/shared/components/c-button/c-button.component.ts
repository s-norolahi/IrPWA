import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';

import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';
import { ButtonConfig } from '../../../models/shared/buttonConfig';

@Component({
  selector: 'c-button',
  imports: [ButtonModule, CommonModule],
  templateUrl: './c-button.component.html',
  styleUrl: './c-button.component.scss'
})


export class CButtonComponent {
  @Input() buttonConfig!: ButtonConfig;
  @Input() loading: boolean = false;
  @Input() disabled: boolean = false;
  @Output() btnClick = new EventEmitter<any>;
  forceHideLoading:boolean=false;
  get className() {
    return this.buttonConfig.class;
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['loading']) {
      const previousValue = changes['loading'].previousValue;
      const currentValue = changes['loading'].currentValue;
      if(previousValue==false && currentValue==true)
        setTimeout(() => {
          this.loading=false;
        }, 3000);
    }
  }
  

}
