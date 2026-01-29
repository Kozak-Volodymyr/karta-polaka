import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { LoaderService } from '../loader/loader';

@Injectable({
  providedIn: 'root',
})

export class Loader implements HttpInterceptor {
  constructor(private loaderService: LoaderService) {}
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    console.log('HTTP START', req.url);
  this.loaderService.show();

  return next.handle(req).pipe(
    finalize(() => {
      console.log('HTTP END', req.url);
      this.loaderService.hide();
    })
  );
}
}
