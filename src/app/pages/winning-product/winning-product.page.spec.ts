import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WinningProductPage } from './winning-product.page';

describe('WinningProductPage', () => {
  let component: WinningProductPage;
  let fixture: ComponentFixture<WinningProductPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(WinningProductPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
