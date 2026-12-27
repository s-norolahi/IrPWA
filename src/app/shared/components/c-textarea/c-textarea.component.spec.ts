import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CTextareaComponent } from './c-textarea.component';

describe('CTextareaComponent', () => {
  let component: CTextareaComponent;
  let fixture: ComponentFixture<CTextareaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CTextareaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CTextareaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
