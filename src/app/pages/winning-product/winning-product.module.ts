import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { WinningProductPageRoutingModule } from './winning-product-routing.module';

import { WinningProductPage } from './winning-product.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    WinningProductPageRoutingModule
  ],
  declarations: [WinningProductPage]
})
export class WinningProductPageModule {}
