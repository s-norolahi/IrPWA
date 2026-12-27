import { Component, Input } from '@angular/core';
import { LabelConfig } from '../../../models/shared/labelConfig';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'c-label',
  templateUrl: './c-label.component.html',
  styleUrl: './c-label.component.scss',
  imports: [CommonModule]
})
export class CLabelComponent {
  @Input() label?: string;
  @Input() value?: string|number;
  @Input() isCurrency:boolean=false;
}
