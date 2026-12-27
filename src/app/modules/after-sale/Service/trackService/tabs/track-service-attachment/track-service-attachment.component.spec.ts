import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackServiceAttachmentComponent } from './track-service-attachment.component';

describe('TrackServiceAttachmentComponent', () => {
  let component: TrackServiceAttachmentComponent;
  let fixture: ComponentFixture<TrackServiceAttachmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackServiceAttachmentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrackServiceAttachmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
