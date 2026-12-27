import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublicTrainingListComponent } from './public-training-list.component';

describe('PublicTrainingListComponent', () => {
  let component: PublicTrainingListComponent;
  let fixture: ComponentFixture<PublicTrainingListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PublicTrainingListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PublicTrainingListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
