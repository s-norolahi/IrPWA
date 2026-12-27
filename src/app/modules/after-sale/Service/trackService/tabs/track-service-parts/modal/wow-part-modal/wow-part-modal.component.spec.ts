import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WowPartModalComponent } from './wow-part-modal.component';

describe('WowPartModalComponent', () => {
  let component: WowPartModalComponent;
  let fixture: ComponentFixture<WowPartModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WowPartModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WowPartModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
