import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, shareReplay, tap } from 'rxjs';
import { UserResponse } from '../../modal/user/user.response';

@Injectable({
  providedIn: 'root'
})

export class UserService {

    constructor(private _http : HttpClient){}

    getUser():Observable<UserResponse[]>{
        return this._http.get<UserResponse[]>('https://dummyjson.com/users')
    }
}