import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { WinningResultPageRoutingModule } from './winning-result-routing.module';

import { WinningResultPage } from './winning-result.page';
import { AngularCountriesFlagsModule } from 'angular-countries-flags'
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
    WinningResultPageRoutingModule,
    AngularCountriesFlagsModule,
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
  declarations: [WinningResultPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class WinningResultPageModule { }
