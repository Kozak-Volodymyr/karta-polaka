import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Category } from '../models/interfaces';

@Injectable({
  providedIn: 'root',
})
export class Db {
   public httpClient=inject(HttpClient)
   private connectionString="http://localhost:5190/api/categories"
   public data: Category[]| undefined
   
   public getCategory():Observable<Category[]>{
      return this.httpClient.get<Category[]>(this.connectionString)
   }
}
