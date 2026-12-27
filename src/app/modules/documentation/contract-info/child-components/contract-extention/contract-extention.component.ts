import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ButtonConfig } from '../../../../../models/shared/buttonConfig';
import { TechContractService } from '../../../../../core/services/techContract/tech-contract.service';
import { MessageService } from 'primeng/api';
import { ToastService } from '../../../../../core/services/others/toast/toast.service';

@Component({
  selector: 'app-contract-extention',
  standalone: false,
  templateUrl: './contract-extention.component.html',
  styleUrl: './contract-extention.component.scss'
})
export class ContractExtentionComponent implements OnInit {
  form!: FormGroup;
  submitConfig: ButtonConfig = { label: 'تایید', class: 'SaveBtnTrackService' }
  resendConfig: ButtonConfig = { label: 'دریافت کد', class: 'SaveBtnTrackService' }
  saveLoading: boolean = false;
  sendCodeLoading: boolean = false;
  countdown: number = 0;
  requestCodeCount:number=0;
  @Output() setVerifyKey = new EventEmitter<any>;
  constructor(private fb: FormBuilder, private contractService: TechContractService, private toastService: ToastService) {
    this.initForm();
    this.initTimer();
  }
  ngOnInit(): void {
    //this.sendCode();
  }
  initForm() {
    this.form = this.fb.group({
      code: ['', [Validators.required, Validators.maxLength(5)]],
    });
  }
  initTimer() {
    setInterval(() => {
      this.countdown--;
    }, 1000);
  }
  get remainMinute() {
    return this.padStart(Math.floor(this.countdown / 60));
  }
  get remainSecond() {
    return this.padStart(this.countdown % 60);
  }
  private padStart(value: number) {
    return ((value > 0) ? value : 0).toString().padStart(2, '0')
  }
  private sendCode() {
    this.countdown = 180;
    this.resendConfig.label='دریافت مجدد کد'
    this.sendCodeLoading = true;
    this.contractService.getCode().subscribe({
      next: (data: any): void => { this.sendCodeLoading = false; this.toastService.showSuccess('کد ارسال شد') },
      error: (): void => { this.sendCodeLoading = false; }
    })
  }
  private verify() {
    this.saveLoading = true;
    this.contractService.verifyCode(this.form.getRawValue().code).subscribe({
      next: (data: any): void => { this.saveLoading = false;  this.setVerifyKey.emit(data.data) },
      error: (): void => { this.saveLoading = false; }
    })
  }
  submit() {
    this.form.markAllAsTouched();
    if (!this.form.valid)
      return;
    this.verify();
  }
  resend() {    
    this.sendCode();
  }

}
