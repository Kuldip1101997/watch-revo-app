import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ProductsCardPageRoutingModule } from './products-card-routing.module';

import { ProductsCardPage } from './products-card.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ProductsCardPageRoutingModule
  ],
  declarations: [ProductsCardPage],
  exports: [ProductsCardPage]
})
export class ProductsCardPageModule { }
