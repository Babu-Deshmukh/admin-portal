import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { takeWhile } from 'rxjs';
import { LoginService } from 'src/app/core/services/auth/login.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit, OnDestroy {
  loginForm: any;
  isAlive: boolean = true;
  disableButton: any;

  constructor(
    private _fb: FormBuilder,
    private router: Router,
    private _httpService: LoginService,
    private _tostr : ToastrService,
     private _loader: NgxUiLoaderService
  ) {
    this.loginForm = _fb.group({
      "userName": ['', [Validators.required]],
      "passWord": ['', [Validators.required]]
    })
  }

  ngOnInit(): void {
  }


  onLogin() {
      if (this.disableButton) {
      return;
    }
    this.disableButton = true;
    var userValid = this.checkUserisValid()
    if (userValid) {
      this._loader.start()
      var obj = {
        "userName": this.loginForm.get('userName').value,
        "password": this.loginForm.get('passWord').value
      }
      this._httpService.login(obj).pipe(takeWhile(() => this.isAlive)).subscribe(
        res => {
          this._tostr.success('Welcome to the portal !!')
          this.router.navigate(['./profile'])
        }, err => {
          this._loader.stop()
        }
      )
    } else {
      this._tostr.warning('Invalid login credentials !!')
      this.disableButton = false
    }


  }

  checkUserisValid() {
    if (this.loginForm.value.userName == 'emilys' && this.loginForm.value.passWord == 'emilyspass') {
      return true
    } else {
      return false
    }
  }

  ngOnDestroy(): void {
    this.isAlive = false
  }
}
