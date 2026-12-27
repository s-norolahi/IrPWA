import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackServiceListComponent } from './track-service-list.component';

describe('TrackServiceListComponent', () => {
  let component: TrackServiceListComponent;
  let fixture: ComponentFixture<TrackServiceListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackServiceListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrackServiceListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
