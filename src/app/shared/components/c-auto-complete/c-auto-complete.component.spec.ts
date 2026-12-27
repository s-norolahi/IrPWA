import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CAutoCompleteComponent } from './c-auto-complete.component';

describe('CAutoCompleteComponent', () => {
  let component: CAutoCompleteComponent;
  let fixture: ComponentFixture<CAutoCompleteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CAutoCompleteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CAutoCompleteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
