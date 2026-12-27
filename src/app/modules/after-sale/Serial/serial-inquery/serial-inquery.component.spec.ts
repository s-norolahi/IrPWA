import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SerialInqueryComponent } from './serial-inquery.component';

describe('SerialInqueryComponent', () => {
  let component: SerialInqueryComponent;
  let fixture: ComponentFixture<SerialInqueryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SerialInqueryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SerialInqueryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
