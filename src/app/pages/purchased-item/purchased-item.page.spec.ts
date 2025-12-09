import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PurchasedItemPage } from './purchased-item.page';

describe('PurchasedItemPage', () => {
  let component: PurchasedItemPage;
  let fixture: ComponentFixture<PurchasedItemPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PurchasedItemPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
