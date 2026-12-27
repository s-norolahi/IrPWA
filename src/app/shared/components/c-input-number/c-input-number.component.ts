import { Component, EventEmitter, Input, Output } from '@angular/core';
import { InputNumberModule } from 'primeng/inputnumber';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'c-input-number',
  imports: [InputNumberModule, FormsModule, ReactiveFormsModule],
  templateUrl: './c-input-number.component.html',
  styleUrl: './c-input-number.component.scss'
})
export class CInputNumberComponent {
  @Output() onChange = new EventEmitter<any>;
  @Input() defaultValue:number=0 
  value: number = this.defaultValue;
  onValueChange(event:any){
    this.onChange.emit(event);
  }
  reset=()=>this.value=this.defaultValue;
}
