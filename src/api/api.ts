import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class Api {
  constructor(private http: HttpClient) { }
  public connection:string="";
  startConnection(){
    
  }
  getSubjects(){

  }
}
