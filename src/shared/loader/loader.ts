import { Component } from '@angular/core';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { LoaderService } from '../../services/loader/loader';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-loader',
  imports: [MatProgressSpinnerModule,AsyncPipe],
  templateUrl: './loader.html',
  styleUrl: './loader.css',
})
export class Loader {
  loading$: Observable<boolean> | undefined;
  constructor(private loaderService: LoaderService) {}
  ngOnInit(): void {
    this.loading$=this.loaderService.loading$
    }; // Subscribe to loading state
  }
