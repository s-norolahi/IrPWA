import { Component, EventEmitter, Output } from '@angular/core';
import { ContractData } from '../../../../contract/contractData';
import { CONTRACT_DATA } from '../../../../../shared/constants/dropdownItems.constant';
import { AuthService } from '../../../../../core/services/auth/auth-service';

@Component({
  selector: 'app-contract-viewer',
  standalone: false,
  templateUrl: './contract-viewer.component.html',
  styleUrl: './contract-viewer.component.scss'
})
export class ContractViewerComponent {

  @Output() contractAccepted = new EventEmitter<void>();
  @Output() refuseDocument = new EventEmitter<any>;
  scrolledToBottom = false;
  accepted = false;
  contract: ContractData = CONTRACT_DATA;
  /**
   *
   */
  constructor(private authService: AuthService) {
    this.contract.technicianName=this.authService.getCurrentUser().displayname;
    
  }
  onScroll(event: any) {

    const element = event.target;

    if (element.scrollHeight - element.scrollTop <= element.clientHeight + 5) {
      this.scrolledToBottom = true;
    }

  }
  prevStep() {
    this.refuseDocument.emit();
  }
  confirm() {

    if (this.scrolledToBottom && this.accepted) {
      this.contractAccepted.emit();
    }

  }

}

