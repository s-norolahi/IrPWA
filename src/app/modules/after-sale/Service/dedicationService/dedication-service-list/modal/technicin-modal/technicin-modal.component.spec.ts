import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnicinModalComponent } from './technicin-modal.component';

describe('TechnicinModalComponent', () => {
  let component: TechnicinModalComponent;
  let fixture: ComponentFixture<TechnicinModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TechnicinModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TechnicinModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
