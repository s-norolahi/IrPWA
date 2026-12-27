import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { BehaviorSubject, catchError, map, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { ToastService } from '../others/toast/toast.service';

@Injectable({
  providedIn: 'root'
})
export class BiometricService {


  private apiUrl = environment.BiometricApi;
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: Observable<any>;

  constructor(private http: HttpClient, private router: Router, private toastService: ToastService) {
    const storedUser = localStorage.getItem('currentUser');
    this.currentUserSubject = new BehaviorSubject<any>(storedUser ? JSON.parse(storedUser) : null);

    this.currentUser = this.currentUserSubject.asObservable();
  }
  getCredentialOptions(userName: string): Observable<any> {    
    return this.http.post<any>(`${this.apiUrl}/fido2/credential-options`, JSON.stringify(userName),{headers:{'Content-Type': 'application/json'}})
      .pipe(
        map(response => {
          return response;
        }),
        catchError(error => {
          console.error(error); // Log the error for debugging  
          throw error; // Rethrow the error to be handled further up the call chain  
        })
      );
  }
  createCredential(userId: string, options: PublicKeyCredential) {
    const _options=<any>(options.response);
    return this.http.post<any>(`${this.apiUrl}/fido2/credential`, 
      JSON.stringify({
        attestationResponse: _options.attestationObject,
        userId: userId
      }),
      {headers:{'Content-Type': 'application/json', 'User-Agent': navigator.userAgent}})   .pipe(
        map(response => {
          return response;
        }),
        catchError(error => {
          console.error(error); // Log the error for debugging  
          throw error; // Rethrow the error to be handled further up the call chain  
        })
      );
}
}
