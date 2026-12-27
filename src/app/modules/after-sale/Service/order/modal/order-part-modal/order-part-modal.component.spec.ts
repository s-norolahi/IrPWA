import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderPartModalComponent } from './order-part-modal.component';

describe('OrderPartModalComponent', () => {
  let component: OrderPartModalComponent;
  let fixture: ComponentFixture<OrderPartModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderPartModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrderPartModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
