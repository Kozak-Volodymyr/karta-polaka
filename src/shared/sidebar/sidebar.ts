import { Component, inject } from '@angular/core';
import { ToggleMenuComponent } from '../../services/toggle-menu-component';
import { ToggleSidebar } from '../../services/toggle-sidebar';

@Component({
  selector: 'app-sidebar',
  imports: [],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  public openMenu=false;
  
  toggleMenuService=inject(ToggleMenuComponent);
  toggleSidebarService=inject(ToggleSidebar);

  toggleSidebar(state:boolean):void{
    this.openMenu=state

    this.toggleMenuService.setToggleMenu(false)
    
    this.toggleSidebarService.setToggleSidebar(state)

  }
}
