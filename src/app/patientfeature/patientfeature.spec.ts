import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Patientfeature } from './patientfeature';

describe('Patientfeature', () => {
  let component: Patientfeature;
  let fixture: ComponentFixture<Patientfeature>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Patientfeature]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Patientfeature);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
