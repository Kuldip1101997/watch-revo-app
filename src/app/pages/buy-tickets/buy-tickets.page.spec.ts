import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BuyTicketsPage } from './buy-tickets.page';

describe('BuyTicketsPage', () => {
  let component: BuyTicketsPage;
  let fixture: ComponentFixture<BuyTicketsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BuyTicketsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
