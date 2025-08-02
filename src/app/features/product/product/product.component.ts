import { Component, OnDestroy, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { takeWhile } from 'rxjs';
import { productResponse } from 'src/app/core/modal/product/product.response';
import { ProductService } from 'src/app/core/services/product/product.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit, OnDestroy {
  isAlive: boolean = true;
  products: productResponse[] = [];
  sortPrice: 'asc' | 'desc' = 'asc';
  sortID: 'asc' | 'desc' = 'asc';

  constructor(
    private _httpService: ProductService,
    private _tostr: ToastrService,
    private _loader: NgxUiLoaderService
  ) { }

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this._loader.start()
    this._httpService.getProduct().pipe(takeWhile(() => this.isAlive)).subscribe(
      res => {
        if (res['products']) {
          this.products = res['products']
          this._loader.stop()
        } else {
          this._tostr.warning('Opps !!, products not found')
          this._loader.stop()
        }
      }, err => {
        this._loader.stop()
      }
    )
  }

  sortByPrice() {
    this.sortPrice = this.sortPrice === 'asc' ? 'desc' : 'asc';

    this.products.sort((a: any, b: any) => {
      return this.sortPrice === 'asc'
        ? a.price - b.price
        : b.price - a.price;
    });
  }

  sortById() {
    this.sortID = this.sortID === 'asc' ? 'desc' : 'asc';

    this.products.sort((a: any, b: any) => {
      return this.sortID === 'asc'
        ? a.id - b.id
        : b.id - a.id;
    });
  }

  ngOnDestroy(): void {
    this.isAlive = false
  }

}
