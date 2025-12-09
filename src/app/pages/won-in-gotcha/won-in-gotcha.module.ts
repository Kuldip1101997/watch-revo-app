import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { WonInGotchaPageRoutingModule } from './won-in-gotcha-routing.module';

import { WonInGotchaPage } from './won-in-gotcha.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    WonInGotchaPageRoutingModule
  ],
  declarations: [WonInGotchaPage]
})
export class WonInGotchaPageModule {}
