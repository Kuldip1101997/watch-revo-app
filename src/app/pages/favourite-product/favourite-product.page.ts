import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-favourite-product',
  templateUrl: './favourite-product.page.html',
  styleUrls: ['./favourite-product.page.scss'],
})
export class FavouriteProductPage implements OnInit {
  favouriteProductData: any = [];
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.getFavouriteProduct();
  }

  goBack() {
    this.navCtrl.back();
  }

  getFavouriteProduct() {
    this.common.showLoading();
    this.service.getFavouriteProduct().subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.favouriteProductData = res.data;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }
}
