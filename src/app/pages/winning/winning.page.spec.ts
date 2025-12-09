import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WinningPage } from './winning.page';

describe('WinningPage', () => {
  let component: WinningPage;
  let fixture: ComponentFixture<WinningPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(WinningPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
