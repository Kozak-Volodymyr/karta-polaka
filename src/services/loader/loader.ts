import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {
  private isLoading = new BehaviorSubject<boolean>(false);
  loading$ = this.isLoading.asObservable();

  private timeoutId?: ReturnType<typeof setTimeout>;
  private requestCount = 0;

  show(delay = 500) {
    this.requestCount++;
    console.log('SHOW', this.requestCount);

    if (this.requestCount === 1) {
      this.timeoutId = setTimeout(() => {
        // 🔒 Guard: only show if requests still active
        if (this.requestCount > 0) {
          console.log('TIMEOUT FIRED');
          this.isLoading.next(true);
        }
      }, delay);
    }
  }

  hide() {
    this.requestCount = Math.max(this.requestCount - 1, 0);
    console.log('HIDE', this.requestCount);

    if (this.requestCount === 0) {
      clearTimeout(this.timeoutId); // 🔑 CRITICAL
      this.isLoading.next(false);
    }
  }
}
