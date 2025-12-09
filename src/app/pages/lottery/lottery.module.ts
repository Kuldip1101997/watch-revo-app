import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { LotteryPageRoutingModule } from './lottery-routing.module';

import { LotteryPage } from './lottery.page';
import { MyTicketsPageModule } from 'src/app/components/my-tickets/my-tickets.module';
import { CarouselCardPageModule } from 'src/app/components/carousel-card/carousel-card.module';

import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';
export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, "./assets/i18n/", ".json");
}

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LotteryPageRoutingModule,
    MyTicketsPageModule,
    CarouselCardPageModule,
    TranslateModule.forChild({
      loader: {
        provide: TranslateLoader,
        //useClass: CustomTranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
  ],
  declarations: [LotteryPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class LotteryPageModule { }
