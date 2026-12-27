import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth/auth-service';
import { CaptchaComponent } from '../captcha/captcha.component';
import { ToastService } from '../../../../core/services/others/toast/toast.service';
import { GlobalMessage } from '../../../../shared/constants/globalMessages';

@Component({
  standalone: false,
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',

})
export class LoginComponent implements OnInit{  
  /*for test*/
  @ViewChild(CaptchaComponent) dntCaptchaComponent!: CaptchaComponent;
  
  form!: FormGroup;
  loading: boolean = false;
  ip: string = "";
  isMobile: boolean = false;
  captchaForm: FormGroup = new FormGroup({
    DNTCaptchaInputText: new FormControl('', { nonNullable: true }),
    DNTCaptchaText: new FormControl('', { nonNullable: true }),
    DNTCaptchaToken: new FormControl('', { nonNullable: true })

  });

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private toastService: ToastService,
    private authService: AuthService,    
  ) {    
    this.form = this.fb.group({
      userName: ['', [Validators.required, Validators.maxLength(25)]],
      pass: ['', [Validators.required, Validators.maxLength(25)]],
      DNTCaptchaInputText: ['', [Validators.required]],
      DNTCaptchaToken: ['', [Validators.required]],
      DNTCaptchaText: ['', [Validators.required]],
    });
  }  
  ngOnInit(): void {
    if(this.authService.isAuthenticated())
      this.router.navigate(['dashboard']);

  }
  onSubmit(): void {
    this.form.updateValueAndValidity();
    this.form.controls['userName'].markAsDirty();
    this.form.controls['pass'].markAsDirty();
    this.dntCaptchaComponent.captchaForm.controls['DNTCaptchaInputText'].markAsDirty();
    if (!this.form.valid && !this.dntCaptchaComponent.captchaForm.valid)
      return;
    this.loginWithCaptch();
  }
  loginWithCaptch() {
    this.loading = true;
    this.authService.loginCaptcha({ ...this.form.getRawValue() }).subscribe({
      next: (data: any): void => {
        this.loading = false;
        this.authService.saveUserData(data);
        this.toastService.showSuccess(GlobalMessage.LOGINMESSAGE);
        this.router.navigate(['dashboard']);
      },
      error: (): void => {
        this.dntCaptchaComponent.loadNewCaptcha();
        this.loading = false;
      }
    });
  }

  
 

  

}
