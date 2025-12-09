import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BuyPricePage } from './buy-price.page';

const routes: Routes = [
  {
    path: '',
    component: BuyPricePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BuyPricePageRoutingModule {}
