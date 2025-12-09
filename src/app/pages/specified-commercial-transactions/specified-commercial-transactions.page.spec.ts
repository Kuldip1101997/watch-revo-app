import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SpecifiedCommercialTransactionsPage } from './specified-commercial-transactions.page';

describe('SpecifiedCommercialTransactionsPage', () => {
  let component: SpecifiedCommercialTransactionsPage;
  let fixture: ComponentFixture<SpecifiedCommercialTransactionsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SpecifiedCommercialTransactionsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
