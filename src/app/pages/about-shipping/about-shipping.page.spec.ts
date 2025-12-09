import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AboutShippingPage } from './about-shipping.page';

describe('AboutShippingPage', () => {
  let component: AboutShippingPage;
  let fixture: ComponentFixture<AboutShippingPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AboutShippingPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
