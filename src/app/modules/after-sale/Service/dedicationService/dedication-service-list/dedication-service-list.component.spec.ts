import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DedicationServiceListComponent } from './dedication-service-list.component';

describe('DedicationServiceListComponent', () => {
  let component: DedicationServiceListComponent;
  let fixture: ComponentFixture<DedicationServiceListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DedicationServiceListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DedicationServiceListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
