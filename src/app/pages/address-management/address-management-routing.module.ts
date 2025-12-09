import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AddressManagementPage } from './address-management.page';

const routes: Routes = [
  {
    path: '',
    component: AddressManagementPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AddressManagementPageRoutingModule {}
