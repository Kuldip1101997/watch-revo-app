import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonicSlides, NavController } from '@ionic/angular';
import * as moment from 'moment';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-orders-details',
  templateUrl: './orders-details.page.html',
  styleUrls: ['./orders-details.page.scss'],
})
export class OrdersDetailsPage implements OnInit {
  swiperModules = [IonicSlides];
  options: any = {
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      bulletClass: 'swiper-pagination-bullet swiper-pagination-testClass',
    },
  };
  ordersId: any;
  productId: any;
  mainProductIdData: any = {};
  productIdData: any = {};
  off: any = 0;
  sizeData: any = [];
  selectedSlot: any = {};
  categoriesId: any;
  moment: any = moment;
  currency: any;
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute
  ) {
    this.route.queryParams.subscribe((params: any) => {
      console.log(params)
      this.ordersId = params.ord_id;
      this.productId = params.product_id
      console.log(this.ordersId)
    });

    this.currency = this.common?.currency
  }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.getProductRequest()
  }

  goBack() {
    this.navCtrl.back();
  }

  getProductRequest() {
    this.common.showLoading();
    this.service.getProductRequest(this.ordersId).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res.data.productDetail);
        this.mainProductIdData = res.data;
        console.log(this.mainProductIdData)
        this.productIdData = res.data.productDetail.find((f: any) => f._id === this.productId)
        console.log(this.productIdData)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

}
