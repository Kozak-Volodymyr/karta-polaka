import { inject, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ToggleMenuComponent } from './toggle-menu-component';

@Injectable({
  providedIn: 'root',
})
export class ToggleSidebar {
  private subject = new BehaviorSubject<boolean>(false);
    toggleSidebar$=this.subject.asObservable();
    setToggleSidebar(value:boolean){
      this.subject.next(value);
      console.log("Sidebar "+value)
 }
}
