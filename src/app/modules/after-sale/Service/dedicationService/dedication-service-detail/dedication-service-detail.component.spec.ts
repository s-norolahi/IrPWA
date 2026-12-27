import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DedicationServiceDetailComponent } from './dedication-service-detail.component';

describe('DedicationServiceDetailComponent', () => {
  let component: DedicationServiceDetailComponent;
  let fixture: ComponentFixture<DedicationServiceDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DedicationServiceDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DedicationServiceDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
