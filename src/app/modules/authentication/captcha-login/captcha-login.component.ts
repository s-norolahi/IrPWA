import { Component, OnInit, signal } from '@angular/core';

import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { Router } from '@angular/router';
import { CaptchaResponse } from '../../../models/auth/captcha-login-models.';
import { NewAuthService } from '../../../core/services/auth/newAuthService.service';
import { AuthService } from '../../../core/services/auth/auth-service';
import { environment } from '../../../../environments/environment.development';

@Component({
  selector: 'app-captcha-login',
  standalone: false,
  templateUrl: './captcha-login.component.html',
  styleUrl: './captcha-login.component.scss'
})
export class CaptchaLoginComponent implements OnInit {
  loginForm!: FormGroup;
 appName:string=environment.appName;
  loading: boolean = false;
  captcha = signal<CaptchaResponse | null>(null);
  constructor(
    private mainApi: NewAuthService,
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
  ) { }
  ngOnInit(): void {
    if (this.authService.isAuthenticated())
      this.router.navigate(['dashboard']);
    this.refreshCaptcha();
    this.initForm();
  }
  refreshCaptcha() {
    
    this.mainApi.getCaptcha().subscribe((response) => {
      this.captcha.set(response);
    })
  }
  submit() {
    this.loginForm.markAllAsTouched();
    if (!this.loginForm.valid)
      return;
    this.login();
  }
  private login() {
    const request = { ...this.loginForm.value, captchaId: this.captcha()?.captchaId };
    this.loading = true;

    this.mainApi.login(request).subscribe({
      next: (data: any): void => {
        debugger;
        this.loading = false;
        this.authService.saveUserData(data);
        this.router.navigate(['dashboard']);
      }, error: (err): void => {

        this.loading = false;
      }
    });
  }
  private initForm() {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
      captchaCode: ['', Validators.required]
    });
  }
}
