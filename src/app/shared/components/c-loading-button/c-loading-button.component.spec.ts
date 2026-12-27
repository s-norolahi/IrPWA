import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CLoadingButtonComponent } from './c-loading-button.component';

describe('CLoadingButtonComponent', () => {
  let component: CLoadingButtonComponent;
  let fixture: ComponentFixture<CLoadingButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CLoadingButtonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CLoadingButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
