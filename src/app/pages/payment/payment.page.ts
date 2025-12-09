import { Component, OnInit } from '@angular/core';
import { IonicSlides, NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-payment',
  templateUrl: './payment.page.html',
  styleUrls: ['./payment.page.scss'],
})
export class PaymentPage implements OnInit {
  swiperModules = [IonicSlides];
  options: any = {
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      bulletClass: 'swiper-pagination-bullet swiper-pagination-testClass',
    },
  };
  settingData: any = [];
  isAlertOpen = false;
  currency: any;
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) {
    this.currency = this.common?.currency
    console.log(this.currency)
  }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.getsetting();
    // this.isAlertOpen = true
  }

  pointsAddedBtn() {
    this.isAlertOpen = false
    setTimeout(() => {
      this.navCtrl.navigateForward(['/tabs/home'])
    }, 500);
  }

  getsetting() {
    this.common.showLoading();
    this.service.getsetting().subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.settingData = res.data?.carousel;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  updateWallet() {

    const data = {
      wallet: 500,
    }
    console.log(data)
    this.common.showLoading();
    this.service.updateWallet(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res?.data);
        if (res?.data) {
          this.isAlertOpen = true
        }
        // this.common.presentToaster(res?.data?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

}
