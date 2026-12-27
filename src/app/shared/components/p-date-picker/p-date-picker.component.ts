import { CommonModule } from '@angular/common';
import { Component, forwardRef, Input } from '@angular/core';

import { AbstractControl, ControlValueAccessor, FormControl, FormGroup, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { NgPersianDatepickerModule } from 'ng-persian-datepicker';
import { ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'p-datePicker',
  //imports: [CommonModule,FormsModule,NgxDatePickerModule  ],  
  imports: [CommonModule,NgPersianDatepickerModule, ReactiveFormsModule,],
  
  templateUrl: './p-date-picker.component.html',
  styleUrl: './p-date-picker.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PDatePickerComponent),
      multi: true
    }

  ]
})
export class PDatePickerComponent implements ControlValueAccessor {
  @Input() label: string='';
  @Input() controlName: string='';
  @Input() formGroup!:FormGroup ;
  @Input() controlItem!:AbstractControl<any, any> | null;
  value: any;

  onChange = (value: any) => {};
  onTouched = () => {};

  writeValue(value: any): void {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }


  dateValue = new FormControl();
}
