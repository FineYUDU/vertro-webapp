import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavHeader } from "./components/nav-header/nav-header";

@Component({
  selector: 'app-web',
  imports: [RouterOutlet, NavHeader],
  templateUrl: './web.html',
  styleUrl: './web.css',
})
export default class Web {}
