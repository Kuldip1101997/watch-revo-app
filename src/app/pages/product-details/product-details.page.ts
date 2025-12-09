import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonicSlides, NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-product-details',
  templateUrl: './product-details.page.html',
  styleUrls: ['./product-details.page.scss'],
})
export class ProductDetailsPage implements OnInit {
  swiperModules = [IonicSlides];
  options: any = {
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      bulletClass: 'swiper-pagination-bullet swiper-pagination-testClass',
    },
  };
  productId: any;
  productIdData: any = {};
  reting: any = 0;
  isFavourite: any = false;
  userDetail: any;
  productReviews: any = [];
  currency: any;
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute,
  ) {
    this.route.queryParams.subscribe((params: any) => {
      console.log(params)
      this.productId = params.pro_id;
      console.log(this.productId)
      if (this.productId) {
        this.getProductById();
        // this.getProfile()
      }
    });

    this.currency = this.common?.currency
    console.log(this.currency)
  }

  ngOnInit() {
  }

  ionViewWillEnter() {
    const userDetail = localStorage.getItem('userDetail')
    console.log(userDetail)
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
      this.getProfile()
    }

  }

  getProfile() {
    this.common.showLoading();
    this.service.getProfile().subscribe(
      (res: any) => {
        this.common.hideLoading();
        if (res.status) {
          console.log(res);
          this.userDetail = res.data
          localStorage.setItem('userDetail', JSON.stringify(res?.data))
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  goBack() {
    this.navCtrl.back();
  }

  async cartPage() {
    if (this.userDetail) {
      if (this.userDetail.rank_type === 'Platinam' || this.userDetail.rank_type === 'Diamond') {
        this.navCtrl.navigateForward(['/cart'], {
          queryParams: { pro_id: this.productId },
        });
      } else {
        const rankTypes = await this.common.returnTranslate("Unfortunately, you won't be eligible to purchase this product.You must have the platinum or the diamond rank");
        this.common.presentToaster(rankTypes);
        // "Unfortunately, you won't be eligible to purchase this product.You must have the platinum or the diamond rank"
      }
    } else {
      const logins = await this.common.returnTranslate("Login required");
      this.common.presentToaster(logins)
      // "Login required"
      this.navCtrl.navigateRoot(['/sign-in']);
      return
    }
  }

  getProductById() {
    this.common.showLoading();
    this.service.getProductById(this.productId).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.productIdData = res.data;
        this.productReviews = res.data.reviews;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  toggleFavourite() {
    this.common.showLoading();
    this.service.toggleFavourite(this.productIdData?._id).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.productIdData = res?.data
        if (this.productId) {
          this.getProductById()
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  onRatingChange(e: any) {
    console.log(e)
    this.reting = e.rating
  }

  createReview() {
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }

    const data = {
      product: this.productIdData._id,
      user: this.userDetail._id,
      rating: this.reting
    }
    this.common.showLoading();
    this.service.createReview(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.common.presentToaster("Rating added successfully")
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }
}
