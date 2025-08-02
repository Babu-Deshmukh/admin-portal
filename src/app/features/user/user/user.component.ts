import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { debounceTime, distinctUntilChanged, takeWhile } from 'rxjs';
import { UserResponse } from 'src/app/core/modal/user/user.response';
import { UserService } from 'src/app/core/services/user/user.service';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit, OnDestroy {
  isAlive: boolean = true;
  users: UserResponse[] = [];
  filteredUsers: UserResponse[] = [];
  searchControl = new FormControl('');

  constructor(
    private _httpService: UserService,
    private _tostr: ToastrService,
    private _loader: NgxUiLoaderService
  ) { }

  ngOnInit(): void {
    this.getUsers();

    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe(searchText => {
        this.filteredUsers = this.filterUsers(searchText ?? '');
      });
  }

  getUsers() {
    this._loader.start()
    this._httpService.getUser().pipe(takeWhile(() => this.isAlive)).subscribe(
      res => {
        this._loader.stop()
        if (res['users'] !== null) {
          this.users = res['users']
          this.filteredUsers = this.users;
        } else {

        }
      }, err => {
        this._loader.stop()
      }
    )
  }

  filterUsers(searchText: string | null): UserResponse[] {
    const search = (searchText ?? '').toLowerCase();
    return this.users.filter(user =>
      user.firstName.toLowerCase().includes(search) ||
      user.lastName.toLowerCase().includes(search)
    );
  }

  ngOnDestroy(): void {
    this.isAlive = false
  }
}
