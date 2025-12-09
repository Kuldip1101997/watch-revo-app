import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { WinningResultPage } from './winning-result.page';

const routes: Routes = [
  {
    path: '',
    component: WinningResultPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class WinningResultPageRoutingModule {}
