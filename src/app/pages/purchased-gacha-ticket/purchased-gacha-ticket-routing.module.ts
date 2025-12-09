import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PurchasedGachaTicketPage } from './purchased-gacha-ticket.page';

const routes: Routes = [
  {
    path: '',
    component: PurchasedGachaTicketPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PurchasedGachaTicketPageRoutingModule {}
