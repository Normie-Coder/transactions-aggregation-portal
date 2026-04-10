import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenderTransaction } from './gender-transaction';

describe('GenderTransaction', () => {
  let component: GenderTransaction;
  let fixture: ComponentFixture<GenderTransaction>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenderTransaction],
    }).compileComponents();

    fixture = TestBed.createComponent(GenderTransaction);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
