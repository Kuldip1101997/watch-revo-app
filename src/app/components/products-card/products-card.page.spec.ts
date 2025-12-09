import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductsCardPage } from './products-card.page';

describe('ProductsCardPage', () => {
  let component: ProductsCardPage;
  let fixture: ComponentFixture<ProductsCardPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductsCardPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
