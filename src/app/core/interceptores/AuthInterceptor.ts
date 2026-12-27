import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { AuthService } from '../services/auth/auth-service';
import { ToastService } from '../services/others/toast/toast.service';
import { LoadingService } from '../services/others/loading/loading.service';


@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private authService: AuthService, private toastService: ToastService,private loadingService:LoadingService) { }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = this.authService.getToken();
    let clonedRequest = req;

    if (token) {
      clonedRequest = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }

    return next.handle(clonedRequest).pipe(
      catchError((error: HttpErrorResponse) => {
        this.loadingService.hide();
        if (error.status === 0) this.handleRefused(error);
        if (error.status === 400) {

          this.handleFluentValicationErrors(error);
        }
        if (error.status === 451) this.handleBusinessError(error);
        if (error.status === 401) {
          this.authService.logout();
        }
        if (error.status === 500)
          this.handleServerError(error);
        return throwError(error);
      })
    );
  }
  private handleFluentValicationErrors(error: HttpErrorResponse) {
    debugger;
    if (!error.error) return;
    if (error.error.errors)
      this.toastService.showError(error.error.errors[0].messages.join(','));
    this.toastService.showError(error.error.message);
  }
  private handleBusinessError(error: HttpErrorResponse) {
    if (!error.error) return;
    this.toastService.showError(error.error.message);
  }
  private handleRefused(error: HttpErrorResponse) {
    this.toastService.showError('خطا در برقراری ارتباط با سرور');
    //alert(JSON.stringify(error));
  }
  private handleServerError(error: HttpErrorResponse) {
    this.toastService.showError('خطای ناشناخته رخ داده است');
  }
}