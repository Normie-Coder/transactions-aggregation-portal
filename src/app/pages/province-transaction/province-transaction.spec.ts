import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProvinceTransaction } from './province-transaction';

describe('ProvinceTransaction', () => {
  let component: ProvinceTransaction;
  let fixture: ComponentFixture<ProvinceTransaction>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProvinceTransaction],
    }).compileComponents();

    fixture = TestBed.createComponent(ProvinceTransaction);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
