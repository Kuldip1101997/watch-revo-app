import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BuyPricePage } from './buy-price.page';

describe('BuyPricePage', () => {
  let component: BuyPricePage;
  let fixture: ComponentFixture<BuyPricePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BuyPricePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
