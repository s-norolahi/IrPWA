import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackServiceStatusComponent } from './track-service-status.component';

describe('TrackServiceStatusComponent', () => {
  let component: TrackServiceStatusComponent;
  let fixture: ComponentFixture<TrackServiceStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackServiceStatusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrackServiceStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
