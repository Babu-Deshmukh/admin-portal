import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { productResponse } from "../../modal/product/product.response";

@Injectable({
    providedIn :"root"
})

export class ProductService {

    apiUrl = "https://dummyjson.com/products"
    constructor(
        private _http : HttpClient
    ){}

    getProduct():Observable<productResponse[]>{
        return this._http.get<productResponse[]>(this.apiUrl)
    }
}