import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {
  constructor(
    private toastr: ToastrService,
    private router: Router
  ) { }

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    const token = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const authReq = token
      ? request.clone({
        setHeaders: {
          Authorization: `Bearer ${token.accessToken}`
        }
      })
      : request;

    return next.handle(authReq).pipe(
      catchError((error: HttpErrorResponse) => {
        // Handle different error types
        if (error.status === 0) {
          this.toastr.error('Network error – check your internet connection.', 'Error');
        } else if (error.status === 401) {
          this.toastr.warning('Unauthorized. Please login again.', '401 Unauthorized');
          this.router.navigate(['/login']);
        } else if (error.status === 403) {
          this.toastr.error('Access Denied', '403 Forbidden');
        } else if (error.status === 404) {
          this.toastr.info('Requested resource not found.', '404 Not Found');
        } else if (error.status === 500) {
          this.toastr.error('Server error occurred. Try again later.', '500 Server Error');
        } else {
          this.toastr.error(error?.message || 'Unknown error', `Error ${error.status}`);
        }

        return throwError(() => error); // Let other subscribers handle it too
      })
    );
  }
}
