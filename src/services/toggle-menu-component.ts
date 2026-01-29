import { inject, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ToggleMenuComponent {
  private subject = new BehaviorSubject<boolean>(true);
  toggleMenu$=this.subject.asObservable();
  setToggleMenu(value:boolean){
    this.subject.next(value);
    console.log("Menu "+ value)
  }

}
