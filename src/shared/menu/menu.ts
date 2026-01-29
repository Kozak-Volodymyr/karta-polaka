import { Component, HostListener, inject } from '@angular/core';
import { Search } from "../search/search";
import { RouterLink, Scroll } from '@angular/router';
import { ToggleMenuComponent } from '../../services/toggle-menu-component';

@Component({
  selector: 'app-menu',
  imports: [Search,RouterLink],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  //Init
  public lastScrollPosition=0;  
  public menuShow=true;
  //MenuService
  toggleService=inject(ToggleMenuComponent);
  ngOnInit(){
    this.toggleService.toggleMenu$.subscribe((value)=>{
      this.menuShow=value
    })
    
  }
  //Scroll
 @HostListener('window:scroll') // for window scroll events
 onScroll() {
  const scrollPosition=window.scrollY || document.documentElement.scrollTop;
  if(scrollPosition>this.lastScrollPosition+300 || this.lastScrollPosition>scrollPosition+300){
    this.lastScrollPosition=scrollPosition
    this.menuShow=false
    this.toggleService.setToggleMenu(false)
  }
}

  
  toggleMenu(){
    this.menuShow=true
    this.toggleService.setToggleMenu(true)
    console.log()
  }
  
}
