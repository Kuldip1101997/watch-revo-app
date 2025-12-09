import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FavouriteProductPage } from './favourite-product.page';

const routes: Routes = [
  {
    path: '',
    component: FavouriteProductPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FavouriteProductPageRoutingModule {}
