import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterServiceListComponent } from './register-service-list.component';

describe('RegisterServiceListComponent', () => {
  let component: RegisterServiceListComponent;
  let fixture: ComponentFixture<RegisterServiceListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterServiceListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterServiceListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
