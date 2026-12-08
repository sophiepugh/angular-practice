import { Component, OnInit } from '@angular/core';
import { UserService } from './user.service';
@Component({
  selector: 'app-user-list',
  template: `<ul><li *ngFor="let u of users">{{ u.name }}</li></ul>`
})
export class UserListComponent implements OnInit {
  users: any[] = [];
  constructor(private svc: UserService) {}
  ngOnInit() { this.users = this.svc.getUsers(); }
}
