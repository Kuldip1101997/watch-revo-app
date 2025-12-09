import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PurchasedGachaTicketPage } from './purchased-gacha-ticket.page';

describe('PurchasedGachaTicketPage', () => {
  let component: PurchasedGachaTicketPage;
  let fixture: ComponentFixture<PurchasedGachaTicketPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PurchasedGachaTicketPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
