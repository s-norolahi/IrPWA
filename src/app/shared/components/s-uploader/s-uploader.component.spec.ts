import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SUploaderComponent } from './s-uploader.component';

describe('SUploaderComponent', () => {
  let component: SUploaderComponent;
  let fixture: ComponentFixture<SUploaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SUploaderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SUploaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
