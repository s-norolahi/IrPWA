import { Component, EventEmitter, forwardRef, input, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { DropdownModule } from 'primeng/dropdown';
import { DropDownConfig } from '../../../models/shared/dropdownConfig';
import { AbstractControl, ControlContainer, ControlValueAccessor, FormControl, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'c-dropdown',
  imports: [DropdownModule, FormsModule, CommonModule],
  templateUrl: './c-drop-down.component.html',
  styleUrl: './c-drop-down.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CDropDownComponent),
      multi: true
    }

  ]
})
export class CDropDownComponent implements ControlValueAccessor {


  @Input() label: string = '';
  @Input() options: any[] = [];
  @Input() placeholder: string = '';
  @Input() controlItem!: AbstractControl<any, any> | null;
  @Input() disabled: boolean = false;
  @Input() above:boolean=false;
  @Input() value: any;
  @Output() changeFromParent=new EventEmitter<any>;
 
  onOptionChange(event: { value: any }) {
    console.log('Selected option:', event.value);
    this.controlItem?.setValue(event.value);
    this.changeFromParent.emit(event.value)
  }
  onChange = (value: any) => { 
    
    console.log('ch');
  };
  onTouched = () => { };

  writeValue(value: any): void {    
    
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
 
  ngOnChanges(changes: SimpleChanges): void {
    console.log('ngOnChanges');
    
   if (changes['value'] != undefined)
   this.controlItem?.setValue(changes['value'].currentValue);
  }
  get panelStyle(){
      return (!this.above)?'':'custom-panel-above';
  }
}
