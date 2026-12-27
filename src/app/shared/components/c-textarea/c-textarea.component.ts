import { CommonModule } from '@angular/common';
import { Component, forwardRef, Input, SimpleChanges } from '@angular/core';
import { AbstractControl, ControlValueAccessor, FormGroup, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { InputTextareaModule } from 'primeng/inputtextarea';

@Component({
  selector: 'c-textarea',
  imports: [InputTextareaModule,CommonModule,FormsModule,ReactiveFormsModule ],
  templateUrl: './c-textarea.component.html',
  styleUrl: './c-textarea.component.scss'
})
export class CTextareaComponent {

  @Input() controlName: string='';
  @Input() label: string='';  
  @Input() placeholder: string = '';  
  @Input() formGroup!: FormGroup; 
  @Input() disabled: boolean = false;
  @Input() defaultValue:string|undefined='sss';
  constructor() { 
    
  }
  get errorMessage() {
    const control = this.formGroup.get(this.controlName);    
    if (control?.touched && control?.invalid) {
      if (control.errors?.['required']) {
        return `${this.label} اجباری است`;
      }
      if (control.errors?.['minlength']) {
        return `${this.label} حداقل${control?.errors?.['minlength'].requiredLength} کاراکتر`;
      }
    }
    return '';
  }
  ngOnChanges(changes: SimpleChanges): void {    
    this.formGroup.get(this.controlName)?.setValue((changes['defaultValue']!==undefined)?changes['defaultValue'].currentValue:'');
   }
}

