import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CUploaderComponent } from './c-uploader.component';

describe('CUploaderComponent', () => {
  let component: CUploaderComponent;
  let fixture: ComponentFixture<CUploaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CUploaderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CUploaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
