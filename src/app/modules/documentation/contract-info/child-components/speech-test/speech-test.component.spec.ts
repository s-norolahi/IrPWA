import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpeechTestComponent } from './speech-test.component';

describe('SpeechTestComponent', () => {
  let component: SpeechTestComponent;
  let fixture: ComponentFixture<SpeechTestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpeechTestComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpeechTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
