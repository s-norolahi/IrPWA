import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompleteDocumentsComponent } from './complete-documents.component';

describe('CompleteDocumentsComponent', () => {
  let component: CompleteDocumentsComponent;
  let fixture: ComponentFixture<CompleteDocumentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompleteDocumentsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompleteDocumentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
