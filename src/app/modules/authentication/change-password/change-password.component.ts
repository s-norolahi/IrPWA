import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ButtonConfig } from '../../../models/shared/buttonConfig';
import { ChangePassword } from '../../../models/auth/changePass';
import { AuthService } from '../../../core/services/auth/auth-service';
import { UtilityService } from '../../../core/services/others/utility/utility.service';
import { ToastService } from '../../../core/services/others/toast/toast.service';
import { Router } from '@angular/router';

@Component({
  selector: 'change-password',
  standalone: false,
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.scss'
})
export class ChangePasswordComponent implements OnInit {
  form!: FormGroup;
  loading: boolean = false;
  saveBtn: ButtonConfig = { label: 'ذخیره', theme: 'primary' }
  constructor(private fb: FormBuilder,private mainService:AuthService,private toastService:ToastService,private router: Router,) { }
  ngOnInit(): void {
    this.initForm();
  }
  submitForm() {
    this.form.markAllAsTouched();
    if(!this.form.valid)
      return;
    this.changePassWord(<ChangePassword>this.form.value);
  }
  private changePassWord(model:ChangePassword){
    this.mainService.changePass(model).subscribe((response:any)=>{this.toastService.showSuccess(response.message);this.router.navigate(['dashboard']);});
  }
  private initForm() {
    this.form = this.fb.group({
      oldPassword: ['', Validators.required],
      newPassword: ['', Validators.required],
      confirmPassword: ['', [Validators.required]],
    }, { validator: this.passwordMatchValidator });
  }
  private passwordMatchValidator(form: FormGroup) {
    const password = form.get('newPassword')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    if (password !== confirmPassword) {
      return { passwordMismatch: true };
    }
    return null;
  }
  get disMatchError() {
    if (this.form.errors && this.form.errors['passwordMismatch'])
      return true;
    return false;
  }
}
