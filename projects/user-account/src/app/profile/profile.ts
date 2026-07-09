import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.html'
})
export class ProfileComponent implements OnInit {
  user: any;

  constructor() { }

  ngOnInit(): void {
    this.loadUserProfile();
  }

  loadUserProfile(): void {
    
  }
}
