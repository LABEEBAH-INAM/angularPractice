import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddRecepies } from './add-recepies';

describe('AddRecepies', () => {
  let component: AddRecepies;
  let fixture: ComponentFixture<AddRecepies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddRecepies]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddRecepies);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
