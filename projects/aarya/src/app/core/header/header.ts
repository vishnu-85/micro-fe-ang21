import { Component, signal , } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Menu } from '../menu'; 
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {

  menu= signal(Menu);

  constructor( ) {

  }
}
