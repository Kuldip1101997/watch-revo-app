import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AboutMyCompanyPage } from './about-my-company.page';

describe('AboutMyCompanyPage', () => {
  let component: AboutMyCompanyPage;
  let fixture: ComponentFixture<AboutMyCompanyPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AboutMyCompanyPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
