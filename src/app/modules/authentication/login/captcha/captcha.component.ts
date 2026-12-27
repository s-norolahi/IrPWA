import { CommonModule, NgOptimizedImage } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CaptchaForm } from '../../../../models/shared/captchaForm';

import { AuthService } from '../../../../core/services/auth/auth-service';
import { CaptchaParams } from '../../../../models/shared/captchaParams';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-captcha',
  imports: [CommonModule, NgOptimizedImage, ReactiveFormsModule,InputTextModule],
  templateUrl: './captcha.component.html',
  styleUrl: './captcha.component.scss'
})
export class CaptchaComponent implements OnInit {
  @Input({ required: true }) captchaForm!: FormGroup<CaptchaForm>;
  captchaImageUrl = '';

  constructor(private loginService: AuthService) {
    
  }
  ngOnInit(): void {
    this.loadNewCaptcha();    
  }
  loadNewCaptcha(): void {
    this.loginService.getDntCaptchaParams().subscribe((data: CaptchaParams) => {
      this.captchaImageUrl = data.dntCaptchaImgUrl;
      this.captchaForm.reset({
        DNTCaptchaText: data.dntCaptchaTextValue,
        DNTCaptchaToken: data.dntCaptchaTokenValue,
        DNTCaptchaInputText: ''
      });
    });
  }
}
