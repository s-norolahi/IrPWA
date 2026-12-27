import { CommonModule } from '@angular/common';
import { Component, forwardRef, Input, SimpleChanges } from '@angular/core';
import { AbstractControl, ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { RadioButtonModule } from 'primeng/radiobutton';

@Component({
  selector: 'c-radio',
  imports: [DropdownModule, FormsModule, CommonModule, RadioButtonModule],
  templateUrl: './c-radio.component.html',
  styleUrl: './c-radio.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CRadioComponent),
      multi: true
    }

  ]
})
export class CRadioComponent {
  @Input() options: RadioOption[] = [];
  @Input() name: string = 'radio-group';
  @Input() disabled: boolean = false;
  @Input() controlItem!: AbstractControl<any, any> | null;
  @Input() defaultValue: any;
  onChange: any = () => {};
  onTouched: any = () => {};

  writeValue(value: any): void {
    this.defaultValue = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  handleChange(): void {
    this.onChange(this.defaultValue);
    this.onTouched();
    this.controlItem?.setValue(this.defaultValue);
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes,'changes');
    
    if (changes['defaultValue'] != undefined)
    this.controlItem?.setValue(changes['defaultValue'].currentValue);
   }
   
}
interface RadioOption {
  label: string;
  value: any;
}
