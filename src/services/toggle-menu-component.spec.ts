import { TestBed } from '@angular/core/testing';

import { ToggleMenuComponent } from './toggle-menu-component';

describe('ToggleMenuComponent', () => {
  let service: ToggleMenuComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ToggleMenuComponent);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
