import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CSpinerComponent } from './c-spiner.component';

describe('CSpinerComponent', () => {
  let component: CSpinerComponent;
  let fixture: ComponentFixture<CSpinerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CSpinerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CSpinerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
