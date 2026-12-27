import { FormsModule } from '@angular/forms';
import { Component } from '@angular/core';
import { InputSwitchModule } from 'primeng/inputswitch';
@Component({
  selector: 'c-switch',
  imports: [FormsModule, InputSwitchModule],
  templateUrl: './c-switch.component.html',
  styleUrl: './c-switch.component.scss'
})
export class CSwitchComponent {
  checked: boolean = false;
}
