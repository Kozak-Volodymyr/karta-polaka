import { Component, inject } from '@angular/core';
import { ToggleMenuComponent } from '../../services/toggle-menu-component';
import { Db } from '../../services/db';
import { Category } from '../../models/interfaces';
import { CategoryCard } from '../../shared/category-card/category-card';

@Component({
  selector: 'app-karta-polaka',
  imports: [CategoryCard],
  templateUrl: './karta-polaka.html',
  styleUrl: './karta-polaka.css',
})
export class KartaPolaka {
  toggleService=inject(ToggleMenuComponent);
  categories:Category[]=[];
  openMenu=false;
  constructor(private db:Db){}

  ngOnInit(){
    this.toggleService.toggleMenu$.subscribe((value)=>{
      this.openMenu=value
    })

   this.db.getCategory().subscribe((data)=>{
      this.categories=data
      console.log(data)
   })
  }
  
}
