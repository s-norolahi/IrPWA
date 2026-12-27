import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CLabelCommentComponent } from './c-label-comment.component';

describe('CLabelCommentComponent', () => {
  let component: CLabelCommentComponent;
  let fixture: ComponentFixture<CLabelCommentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CLabelCommentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CLabelCommentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
