import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToggleButtonModule } from 'primeng/togglebutton';
@Component({
  selector: 'c-toggle',
  imports: [ToggleButtonModule,FormsModule, ReactiveFormsModule],
  templateUrl: './c-toggle.component.html',
  styleUrl: './c-toggle.component.scss'
})
export class CToggleComponent {
  @Output() onChange = new EventEmitter<any>;
  @Input() onLabel: string = 'on';
  @Input() offLabel: string = 'off';
  @Input() label: string = '';
  @Input() checked: boolean = true;
  onValueChange(event: any) {
    console.log(event,'event');
    this.onChange.emit(event);
  }
}
