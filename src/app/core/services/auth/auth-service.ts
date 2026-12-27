export abstract class DNTCaptchaBase {
  DNTCaptchaText = "";
  DNTCaptchaToken = "";
  DNTCaptchaInputText = "";
}
export class LoginForm extends DNTCaptchaBase {
  constructor(
    public Username: string,
    public Password: string) { super(); }
}

import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, catchError, map, Observable, throwError } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { CaptchaParams } from '../../../models/shared/captchaParams';
import { ToastService } from '../others/toast/toast.service';
import { AuthRequest } from '../../../models/auth/authRequest';
import { ModifyNationalCode } from '../../../models/afterSaleService/trackService/modifyNationalCode';
import { ChangePassword } from '../../../models/auth/changePass';
import { ModifyProfile } from '../../../models/auth/modifyProfile';
import { LoginModel } from '../../../models/auth/loginModel';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  //private apiUrl = 'https://localhost:7255/api/Captcha';
  private apiUrl = environment.ApiUrl;
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: Observable<any>;

  constructor(private http: HttpClient, private router: Router, private toastService: ToastService) {
    const storedUser = localStorage.getItem('currentUser');
    this.currentUserSubject = new BehaviorSubject<any>(storedUser ? JSON.parse(storedUser) : null);

    this.currentUser = this.currentUserSubject.asObservable();
  }
  getDntCaptchaParams(): Observable<CaptchaParams> {

    return this.http.get<CaptchaParams>(`${this.apiUrl}/Authentication/CreateDNTCaptchaParams`,
      {
        withCredentials: true
      }).pipe(
        catchError((err) => {
          if (err.status === 429) {
            this.toastService.showError('Too many requests for captcha generation.');
          }
          return throwError(err);
        })
      );
  }
  loginCaptcha(body: AuthRequest): Observable<any> {
    const data: string = new HttpParams({ fromObject: { ...body } }).toString();
    let options = { headers: new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded'), crossDomain: true, withCredentials: true };
    return this.http.post<any>(`${this.apiUrl}/Authentication/newAuth`, data, options);
  }
  login=(loginModel:LoginModel):Observable<any>=>
  this.http.post<any>(`${this.apiUrl}/Authentication/signIn`,loginModel);
  getCode=(userName:string):Observable<any>=>
    this.http.post<any>(`${this.apiUrl}/Authentication/GetCode?userName=${userName}`,{});
  
  

  logout(): void {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
    this.router.navigate(['/']);
  }
  changePass(model: ChangePassword) {    
    return this.http.put(`${this.apiUrl}/Authentication/ChangePassword`, model);
  }
 
  saveUserData(response: any): void {
    localStorage.setItem('currentUser', JSON.stringify(response));
    this.currentUserSubject.next(response);
  }
  getCurrentUser(): any {
    return this.currentUserSubject.value;
  }
  getToken(): string | null {
    const currentUser = this.currentUserSubject.value;
    return currentUser ? currentUser.token : null;
  }
  refreshToken(): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/refresh-token`, { refreshToken: this.getToken() })
      .pipe(
        map(response => {
          // Update the stored token
          localStorage.setItem('currentUser', JSON.stringify(response));
          this.currentUserSubject.next(response);
          return response;
        }),
        catchError(error => {
          this.logout();  
          this.router.navigate(['/']);
          throw error;
        })
      );
  }
  isAuthenticated(): boolean {
    return !!this.getToken();
  }





}
