import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Appointmentfeature } from './appointmentfeature';

describe('Appointmentfeature', () => {
  let component: Appointmentfeature;
  let fixture: ComponentFixture<Appointmentfeature>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Appointmentfeature]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Appointmentfeature);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
