import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllRecepies } from './all-recepies';

describe('AllRecepies', () => {
  let component: AllRecepies;
  let fixture: ComponentFixture<AllRecepies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllRecepies]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllRecepies);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
