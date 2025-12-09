import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { WinningProductPage } from './winning-product.page';

const routes: Routes = [
  {
    path: '',
    component: WinningProductPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class WinningProductPageRoutingModule {}
