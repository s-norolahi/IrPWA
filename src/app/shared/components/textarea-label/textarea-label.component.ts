import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { InputTextareaModule } from 'primeng/inputtextarea';

@Component({
  selector: 'textarea-label',  
  templateUrl: './textarea-label.component.html',
  imports: [InputTextareaModule,CommonModule,FormsModule,ReactiveFormsModule ],
  styleUrl: './textarea-label.component.scss'
})
export class TextareaLabelComponent {
  @Input() label?: string;
  @Input() value?: string|number;
}
