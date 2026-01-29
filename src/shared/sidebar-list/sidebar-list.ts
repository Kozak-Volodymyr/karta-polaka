import { Component, Input } from '@angular/core';
import {MatExpansionModule} from '@angular/material/expansion';

@Component({
  selector: 'app-sidebar-list',
  imports: [MatExpansionModule],
  templateUrl: './sidebar-list.html',
  styleUrl: './sidebar-list.css',
})
export class SidebarList {
 @Input() sidebarListEl:any
}
