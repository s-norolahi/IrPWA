import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideoAuthorizationComponent } from './video-authorization.component';

describe('VideoAuthorizationComponent', () => {
  let component: VideoAuthorizationComponent;
  let fixture: ComponentFixture<VideoAuthorizationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideoAuthorizationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VideoAuthorizationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
