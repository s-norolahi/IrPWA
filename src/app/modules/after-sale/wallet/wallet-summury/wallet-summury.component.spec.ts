import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WalletSummuryComponent } from './wallet-summury.component';

describe('WalletSummuryComponent', () => {
  let component: WalletSummuryComponent;
  let fixture: ComponentFixture<WalletSummuryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WalletSummuryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WalletSummuryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
