import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CityTransaction } from './city-transaction';

describe('CityTransaction', () => {
  let component: CityTransaction;
  let fixture: ComponentFixture<CityTransaction>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CityTransaction],
    }).compileComponents();

    fixture = TestBed.createComponent(CityTransaction);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
