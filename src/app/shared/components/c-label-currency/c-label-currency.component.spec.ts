import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CLabelCurrencyComponent } from './c-label-currency.component';

describe('CLabelCurrencyComponent', () => {
  let component: CLabelCurrencyComponent;
  let fixture: ComponentFixture<CLabelCurrencyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CLabelCurrencyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CLabelCurrencyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
