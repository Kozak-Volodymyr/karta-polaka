import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KartaPolaka } from './karta-polaka';

describe('KartaPolaka', () => {
  let component: KartaPolaka;
  let fixture: ComponentFixture<KartaPolaka>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KartaPolaka]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KartaPolaka);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
