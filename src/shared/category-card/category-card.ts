import { Component, inject, Input } from '@angular/core';
import { NgClass,AsyncPipe } from '@angular/common';
import { Category } from '../../models/interfaces';
import { ToggleSidebar } from '../../services/toggle-sidebar';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-category-card',
  imports: [NgClass,AsyncPipe],
  templateUrl: './category-card.html',
  styleUrl: './category-card.css',
})
export class CategoryCard {
  constructor(private ds:DomSanitizer){}
  
  toggleSidebarService=inject(ToggleSidebar);
  safeURL?:SafeResourceUrl
  private _category!: Category;

  @Input()
  set category(value: Category) {
    this._category = value;
    console.log(this._category)
    if (value?.youtubeUrl) {
      this.safeURL =
        this.ds.bypassSecurityTrustResourceUrl(value.youtubeUrl);
    } else {
      this.safeURL = undefined;
    }
  }

get category(): Category {
    return this._category;
  }

  openSidebar$ = this.toggleSidebarService.toggleSidebar$;
  

  
}
