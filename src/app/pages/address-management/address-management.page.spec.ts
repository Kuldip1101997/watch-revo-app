import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddressManagementPage } from './address-management.page';

describe('AddressManagementPage', () => {
  let component: AddressManagementPage;
  let fixture: ComponentFixture<AddressManagementPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AddressManagementPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
