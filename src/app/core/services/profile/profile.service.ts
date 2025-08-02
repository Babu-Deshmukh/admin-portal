import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { profileResponse } from "../../modal/profile/profile.response";

@Injectable({
  providedIn: 'root'
})

export class ProfileService {

    constructor(
        private _http : HttpClient
    ){}

    getProfileInfo():Observable<profileResponse>{
        return this._http.get<profileResponse>('https://dummyjson.com/auth/me')
    }
}