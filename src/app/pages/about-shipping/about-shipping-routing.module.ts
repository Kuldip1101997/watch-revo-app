import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AboutShippingPage } from './about-shipping.page';

const routes: Routes = [
  {
    path: '',
    component: AboutShippingPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AboutShippingPageRoutingModule {}
