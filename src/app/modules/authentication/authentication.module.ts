import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthenticationRoutingModule } from './authentication-routing.module';
import { LoginComponent } from './login/login/login.component';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { ReactiveFormsModule } from '@angular/forms';
import { PasswordModule } from 'primeng/password';
import { CardModule } from 'primeng/card';

import { ModalContainerComponent } from '../../shared/components/modal-container/modal-container.component';
import { CDropDownComponent } from '../../shared/components/c-drop-down/c-drop-down.component';
import { DropdownModule } from 'primeng/dropdown';
import { CInputComponent } from '../../shared/components/c-input/c-input.component';
import { CaptchaComponent } from './login/captcha/captcha.component';
import { ChangePasswordComponent } from './change-password/change-password.component';


import { SharedModule } from '../../shared/shared.module';
import { ProfileComponent } from './profile/profile.component';
import { NewLoginComponent } from './login/new-login/new-login.component';
import { CaptchaLoginComponent } from './captcha-login/captcha-login.component';


@NgModule({
  declarations: [LoginComponent,ChangePasswordComponent,ProfileComponent,NewLoginComponent,CaptchaLoginComponent],
  imports: [
    SharedModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,    
    PasswordModule,    
    CardModule,
    CommonModule,
    AuthenticationRoutingModule,  // Import routing for the AuthModule
    ModalContainerComponent,
    CDropDownComponent,
    DropdownModule,
    CInputComponent,
    CaptchaComponent,    
    
  ]
})
export class AuthenticationModule { }
