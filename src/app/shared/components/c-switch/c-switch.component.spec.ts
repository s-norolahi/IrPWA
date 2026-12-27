import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CSwitchComponent } from './c-switch.component';

describe('CSwitchComponent', () => {
  let component: CSwitchComponent;
  let fixture: ComponentFixture<CSwitchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CSwitchComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CSwitchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
