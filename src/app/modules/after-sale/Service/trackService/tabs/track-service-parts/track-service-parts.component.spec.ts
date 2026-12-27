import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackServicePartsComponent } from './track-service-parts.component';

describe('TrackServicePartsComponent', () => {
  let component: TrackServicePartsComponent;
  let fixture: ComponentFixture<TrackServicePartsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackServicePartsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrackServicePartsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
