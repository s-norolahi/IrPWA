import { Component, Input } from '@angular/core';
import { LabelConfig } from '../../../models/shared/labelConfig';
import { CommonModule, DecimalPipe } from '@angular/common';

@Component({
  selector: 'c-label-currency',
  imports: [CommonModule],
  templateUrl: './c-label-currency.component.html',
  styleUrl: './c-label-currency.component.scss',  
})
export class CLabelCurrencyComponent {
  @Input() config!: LabelConfig;
}
