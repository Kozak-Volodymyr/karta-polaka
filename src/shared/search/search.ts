import { Component } from '@angular/core';

@Component({
  selector: 'app-search',
  imports: [],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  public isSearchOpen = false;
  openSearch(){
    this.isSearchOpen=!this.isSearchOpen
  }
}
