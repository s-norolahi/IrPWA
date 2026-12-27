import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackServiceDetailComponent } from './track-service-detail.component';

describe('TrackServiceDetailComponent', () => {
  let component: TrackServiceDetailComponent;
  let fixture: ComponentFixture<TrackServiceDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackServiceDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrackServiceDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
