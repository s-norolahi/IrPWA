import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastService } from '../../../../core/services/others/toast/toast.service';
import { AuthService } from '../../../../core/services/auth/auth-service';
import { GlobalMessage } from '../../../../shared/constants/globalMessages';
import { UtilityService } from '../../../../core/services/others/utility/utility.service';

@Component({
  selector: 'app-new-login',
  standalone: false,
  templateUrl: './new-login.component.html',
  styleUrl: './new-login.component.scss'
})
export class NewLoginComponent {
  form!: FormGroup;
  SmsCodeform!: FormGroup;
  loading: boolean = false;
  smsLoading: boolean = true;
  showSms: boolean = false;
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private toastService: ToastService,
    private utilityService: UtilityService,
    private authService: AuthService,
  ) {
    this.form = this.fb.group({
      userName: ['', [Validators.required, Validators.maxLength(25)]],
      pass: ['', [Validators.required, Validators.maxLength(25)]],
      code: [''],
    });
  }
  ngOnInit(): void {
    if (this.authService.isAuthenticated())
      this.router.navigate(['dashboard']);
  }
  onSubmit(): void {
    this.form.updateValueAndValidity();
    this.form.controls['userName'].markAsDirty();
    this.form.controls['pass'].markAsDirty();
    if (this.showSms)
      this.form.controls['code'].markAsDirty();
    if (this.form.valid)
      this.login();
  }
  login() {
    this.loading = true;
    const { userName, pass, code } = this.form.value;
        this.authService.login({ userName: userName, pass: pass, code: code }).subscribe({
          next: (data: any): void => {
            this.loading = false;
            if (!data.isSuccess) {
              this.setShowSmsCode();
              this.loading = false;
              return;
            }
            this.authService.saveUserData(data);
            this.toastService.showSuccess(GlobalMessage.LOGINMESSAGE);
            this.router.navigate(['dashboard']);
          },error: (err): void => { 
            console.log(err.status,'err');       
            this.toastService.showError(GlobalMessage.ERROR500);
            this.loading = false;        
          }
        });
      }
  getCode = () => {
    this.smsLoading = true;
    setTimeout(() => {
      this.smsLoading = false;
    }, this.delayTime);
    this.authService.getCode(this.form.value.userName).subscribe(res => console.log(res, 'res'));
  }
  private setShowSmsCode() {
    this.showSms = true;
    this.utilityService.setValidation(this.form.get('code'), [Validators.required]);
    this.toastService.showError('نام کاربری یا کلمه عبور صحیح نمیباشد');
    setTimeout(() => {
      this.smsLoading=false;
    }, this.delayTime);
  }
  private get delayTime(){
    return 3 * 60 * 1000;
  }
}
