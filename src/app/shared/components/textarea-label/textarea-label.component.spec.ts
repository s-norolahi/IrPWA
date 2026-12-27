import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextareaLabelComponent } from './textarea-label.component';

describe('TextareaLabelComponent', () => {
  let component: TextareaLabelComponent;
  let fixture: ComponentFixture<TextareaLabelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextareaLabelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TextareaLabelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
