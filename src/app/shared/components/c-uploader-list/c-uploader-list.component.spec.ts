import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CUploaderListComponent } from './c-uploader-list.component';

describe('CUploaderListComponent', () => {
  let component: CUploaderListComponent;
  let fixture: ComponentFixture<CUploaderListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CUploaderListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CUploaderListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
