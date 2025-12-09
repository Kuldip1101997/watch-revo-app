import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LotteryDetailsPage } from './lottery-details.page';

describe('LotteryDetailsPage', () => {
  let component: LotteryDetailsPage;
  let fixture: ComponentFixture<LotteryDetailsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(LotteryDetailsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
