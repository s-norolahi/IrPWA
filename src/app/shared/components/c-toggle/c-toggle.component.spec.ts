import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CToggleComponent } from './c-toggle.component';

describe('CToggleComponent', () => {
  let component: CToggleComponent;
  let fixture: ComponentFixture<CToggleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CToggleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CToggleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
