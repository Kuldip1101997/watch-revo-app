import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PurchasedItemPage } from './purchased-item.page';

const routes: Routes = [
  {
    path: '',
    component: PurchasedItemPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PurchasedItemPageRoutingModule {}
