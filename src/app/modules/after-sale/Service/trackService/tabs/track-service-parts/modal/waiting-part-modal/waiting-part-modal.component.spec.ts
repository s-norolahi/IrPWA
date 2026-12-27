import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WaitingPartModalComponent } from './waiting-part-modal.component';

describe('WaitingPartModalComponent', () => {
  let component: WaitingPartModalComponent;
  let fixture: ComponentFixture<WaitingPartModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WaitingPartModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WaitingPartModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
