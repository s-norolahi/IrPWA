import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackServiceMoreInfoComponent } from './track-service-more-info.component';

describe('TrackServiceMoreInfoComponent', () => {
  let component: TrackServiceMoreInfoComponent;
  let fixture: ComponentFixture<TrackServiceMoreInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackServiceMoreInfoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrackServiceMoreInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
