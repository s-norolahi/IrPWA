import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CProfileMenuComponent } from './c-profile-menu.component';

describe('CProfileMenuComponent', () => {
  let component: CProfileMenuComponent;
  let fixture: ComponentFixture<CProfileMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CProfileMenuComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CProfileMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
