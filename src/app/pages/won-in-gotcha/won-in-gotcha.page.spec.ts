import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WonInGotchaPage } from './won-in-gotcha.page';

describe('WonInGotchaPage', () => {
  let component: WonInGotchaPage;
  let fixture: ComponentFixture<WonInGotchaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(WonInGotchaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
