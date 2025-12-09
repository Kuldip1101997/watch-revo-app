import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AboutMyCompanyPage } from './about-my-company.page';

const routes: Routes = [
  {
    path: '',
    component: AboutMyCompanyPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AboutMyCompanyPageRoutingModule {}
