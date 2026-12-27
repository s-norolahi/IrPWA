import { Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  constructor(private messageService: MessageService) { }
  showSuccess(message:string) {    
    this.messageService.add({ severity: 'success', summary: 'موفق', detail: message });
  }
  showError(message:string) {
    this.messageService.add({ severity: 'error', summary: 'خطا', detail: message });
  }
  showWarn(message:string) {
    this.messageService.add({ severity: 'warn', summary: 'هشدار', detail: message });
}
}
