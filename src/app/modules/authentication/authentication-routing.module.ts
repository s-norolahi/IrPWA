import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login/login.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { ProfileComponent } from './profile/profile.component';
import { NewLoginComponent } from './login/new-login/new-login.component';
import { CaptchaLoginComponent } from './captcha-login/captcha-login.component';


const routes: Routes = [
  { path: '', component: CaptchaLoginComponent },
  { path: 'changePass', component: ChangePasswordComponent },
  { path: 'profile', component: ProfileComponent },

];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthenticationRoutingModule { 

  
}
