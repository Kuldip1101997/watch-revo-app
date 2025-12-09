import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LotteryDetailsPage } from './lottery-details.page';

const routes: Routes = [
  {
    path: '',
    component: LotteryDetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LotteryDetailsPageRoutingModule {}
