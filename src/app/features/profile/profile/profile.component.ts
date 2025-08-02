import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { takeWhile } from 'rxjs';
import { profileResponse } from 'src/app/core/modal/profile/profile.response';
import { ProfileService } from 'src/app/core/services/profile/profile.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class profileComponent implements OnInit, OnDestroy {
  isAlive: boolean = true;
  user!: profileResponse;

  constructor(
    private _httpService: ProfileService,
    private _tostr: ToastrService,
    private router: Router,
    private _loader : NgxUiLoaderService
  ) { }

  ngOnInit(): void {
    this.getProfile()
  }

  getProfile() {
    this._loader.start()
    this._httpService.getProfileInfo().pipe(takeWhile(() => this.isAlive)).subscribe(
      res => {
        if (res !== null) {
          this.user = res
          this._loader.stop()
        } else {
          this._tostr.warning('Opps !!, Profile not found')
          this._loader.stop()
        }
      }, err => {
        this._loader.stop()
      }
    )
  }

  logout() {
    localStorage.clear()
    this.router.navigate(['./login'])
  }

  ngOnDestroy(): void {
    this.isAlive = false
  }
}
