import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WinningResultPage } from './winning-result.page';

describe('WinningResultPage', () => {
  let component: WinningResultPage;
  let fixture: ComponentFixture<WinningResultPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(WinningResultPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
