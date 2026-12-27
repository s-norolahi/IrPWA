import { Component, Input } from '@angular/core';
import { DialogModule } from 'primeng/dialog';
@Component({
  selector: 'modal-container',
  imports: [DialogModule],
  templateUrl: './modal-container.component.html',
  styleUrl: './modal-container.component.scss'
})
export class ModalContainerComponent {
  @Input() width:string='25rem';
  @Input() height:string='25rem';
  @Input() headerTitle:string='';
  visible: boolean = false;
  showDialog() {
      this.visible = true;
  }
  closeDialog() {
    this.visible = false;
}
}
