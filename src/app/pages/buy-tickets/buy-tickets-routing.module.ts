import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BuyTicketsPage } from './buy-tickets.page';

const routes: Routes = [
  {
    path: '',
    component: BuyTicketsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BuyTicketsPageRoutingModule {}
