import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
 @Output() pageSelected = new EventEmitter<string>();
  
  route = [
    {
      displayName: 'Profile',
      route: '/profile',
    },
    {
      displayName: 'User Page',
      route: '/user',
    },
    {
      displayName: 'Product Page',
      route: '/product',
    },
  ]
  constructor(public router: Router,) { }

  logoutUser(){
   localStorage.clear()
   this.router.navigate(['./login'])
  }
}
