import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CInputNumberComponent } from './c-input-number.component';

describe('CInputNumberComponent', () => {
  let component: CInputNumberComponent;
  let fixture: ComponentFixture<CInputNumberComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CInputNumberComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CInputNumberComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
