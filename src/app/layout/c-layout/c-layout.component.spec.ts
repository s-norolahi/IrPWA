import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CLayoutComponent } from './c-layout.component';

describe('CLayoutComponent', () => {
  let component: CLayoutComponent;
  let fixture: ComponentFixture<CLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CLayoutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
