import { Component, signal } from '@angular/core';
import { RouterOutlet,RouterModule } from '@angular/router';
import { Menu } from '../shared/menu/menu';
import { Sidebar } from '../shared/sidebar/sidebar';
import { Loader } from "../shared/loader/loader";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menu, Sidebar, RouterModule, Loader],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
}