import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FavouriteProductPage } from './favourite-product.page';

describe('FavouriteProductPage', () => {
  let component: FavouriteProductPage;
  let fixture: ComponentFixture<FavouriteProductPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(FavouriteProductPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
