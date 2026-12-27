import { CommonModule } from '@angular/common';
import { Component, ElementRef, forwardRef, Input, SimpleChanges, ViewChild } from '@angular/core';
import { AbstractControl, ControlValueAccessor, FormGroup, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'c-input',
  imports: [InputTextModule, CommonModule, FormsModule, ReactiveFormsModule,FloatLabelModule],
  templateUrl: './c-input.component.html',
  styleUrl: './c-input.component.scss',
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => CInputComponent),
    multi: true
  }]
})
export class CInputComponent {
  @Input() controlName: string = '';
  @Input() label: string = '';
  @Input() type: string = 'text';
  @Input() placeholder: string = '';
  @Input() formGroup!: FormGroup;
  @Input() disabled: boolean = false;
  @Input() maxlength: number = 1000;
  @Input() defaultValue: string | undefined;
  @ViewChild('inp') inp!: ElementRef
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
      if (control.errors?.['min']) {
        return `${this.label} حداقل${control?.errors?.['min'].min}`;
      }
    }
    return '';
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['defaultValue'] != undefined)
      this.formGroup.get(this.controlName)?.setValue(changes['defaultValue'].currentValue);
  }
  pickText(){    
    this.inp.nativeElement.select();
  }
}
