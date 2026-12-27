import { Component, Input, OnInit, signal } from '@angular/core';
import { ContractData } from '../../../../contract/contractData';
import { AuthService } from '../../../../../core/services/auth/auth-service';
import { TechContractService } from '../../../../../core/services/techContract/tech-contract.service';
import { TechnicianContractContent } from '../../../../../models/training/technician-contract-content';


@Component({
  selector: 'app-contract-template',
  standalone: false,
  templateUrl: './contract-template.component.html',
  styleUrl: './contract-template.component.scss'
})
export class ContractTemplateComponent implements OnInit {
  @Input({ required: true }) contract!: ContractData;
  contractContent=signal<TechnicianContractContent|null>(null);
  constructor(private authService: AuthService, private technicianContractService: TechContractService) {

  }
  ngOnInit(): void {
    this.technicianContractService.getContent().subscribe((response) => {
       console.log(response, 'contractContent');
       this.contractContent.set(response) });
  }
  get userDisplayName() {
    return ' '+this.authService.getCurrentUser().displayname+' ';
  }

}
