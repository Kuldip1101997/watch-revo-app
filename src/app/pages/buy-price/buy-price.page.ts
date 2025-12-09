import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonicSlides, NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-buy-price',
  templateUrl: './buy-price.page.html',
  styleUrls: ['./buy-price.page.scss'],
})
export class BuyPricePage implements OnInit {
  swiperModules = [IonicSlides];
  options: any = {
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      bulletClass: 'swiper-pagination-bullet swiper-pagination-testClass',
    },
  };
  settingData: any = [];
  progress: any = 0;
  userDetail: any;
  lotteryData: any = [];
  nopayment: any;
  currency: any;
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute,
  ) {
    this.route.queryParams.subscribe((params: any) => {
      console.log(params)
      this.nopayment = params.type;
      console.log(this.nopayment)
    });

    this.currency = this.common?.currency
    console.log(this.currency)
  }

  ngOnInit() {
  }

  ionViewWillEnter() {
    // this.getsetting();
    this.getLottery();

    const userDetail = localStorage.getItem('userDetail')
    console.log(userDetail)
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }
  }

  paymentPage() {
    this.navCtrl.navigateForward(['/tabs/payment'])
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

  getLottery() {
    this.common.showLoading();
    this.service.getLottery().subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.lotteryData = res.data;
        // this.common.presentToaster(res?.message)

        this.lotteryData.forEach((element: any) => {
          element.progress = Math.round((((element?.soldTicket || 0) * 100) / element?.capacity)).toFixed(2)
        });
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  requestLottery(item: any, qty: any) {
    const data: any = {
      user: this.userDetail?._id,
      lottery: item?._id,
      total: item?.price,
      quantity: qty
    }

    this.common.showLoading();
    this.service.requestLottery(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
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
