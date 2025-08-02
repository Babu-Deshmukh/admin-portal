import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, shareReplay, tap } from 'rxjs';
import { JwtResponse } from '../../modal/login/jwtResponse';
import { JwtRequest } from '../../modal/login/jwT.request';
import { NgxUiLoaderService } from 'ngx-ui-loader';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  baseUrl: any;
  config: any;
  
  constructor(
    private _http: HttpClient,
    private ngxUiLoaderService: NgxUiLoaderService,
  ) { 
    this.config = this.ngxUiLoaderService.getDefaultConfig();
  }

  login(obj): Observable<JwtResponse> {
    let jwtRequest: JwtRequest = { username: obj.userName, password: obj.password };

    return this._http.post<JwtResponse>('https://dummyjson.com/auth/login', jwtRequest).pipe(
      tap((resp: JwtResponse) => this.setSession(resp)),
      shareReplay()
    );
  }

  private setSession(authResult) {
    localStorage.setItem('currentUser', JSON.stringify(authResult))
  }

  isLoggedIn() {
    if (localStorage.getItem('currentUser')) {
      return true;
    }
    return false;
  }

}
