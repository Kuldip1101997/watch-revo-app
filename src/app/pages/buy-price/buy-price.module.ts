import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { BuyPricePageRoutingModule } from './buy-price-routing.module';

import { BuyPricePage } from './buy-price.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BuyPricePageRoutingModule
  ],
  declarations: [BuyPricePage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class BuyPricePageModule { }
