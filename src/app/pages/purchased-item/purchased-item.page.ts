import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-purchased-item',
  templateUrl: './purchased-item.page.html',
  styleUrls: ['./purchased-item.page.scss'],
})
export class PurchasedItemPage implements OnInit {
  ordersData: any = [];
  currency: any;
  selectedOrder: any = {};
  isAlertOpen = false;
  submitted: any = false;
  reviewsModel: any = {
    reviews: 0,
    description: '',
  }
  reting: any = 0;
  // reviewsBtn: any = 'Product';
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) {
    this.currency = this.common?.currency
  }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.getProductRequestbyUser();
  }

  goBack() {
    this.navCtrl.back();
  }

  getProductRequestbyUser() {
    this.common.showLoading();
    this.service.getProductRequestbyUser().subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.ordersData = res.data;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  ordersDetails(id: any, product_id: any) {
    this.navCtrl.navigateForward(['/orders-details'], {
      queryParams: { ord_id: id, product_id },
    });
  }

  onRatingChange(e: any) {
    console.log(e)
    this.reting = e.rating
  }

  async createReview(reviewsForm: any) {
    if (reviewsForm.form.invalid) {
      this.submitted = true
      return
    }

    if (this.reting === 0) {
      const ratings = await this.common.returnTranslate('Rating is required');
      this.common.presentToaster(ratings);
      return
      // 'Rating is required'
    }

    let data: any = {
      description: this.reviewsModel.description,
      rating: this.reting,
      product: this.selectedOrder.productDetail.product._id
    }

    // if (this.reviewsBtn === 'Product') {
    //   data.product = this.selectedOrder.productDetail.product._id
    // } else {
    //   data.seller = this.selectedOrder.productDetail.seller_id
    // }
    console.log(data);
    // return
    this.common.showLoading();
    this.service.createReviews(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        if (res?.status) {
          this.submitted = false
          this.isAlertOpen = false;
          setTimeout(async () => {
            const ratingsAdded = await this.common.returnTranslate("Rating added successfully");
            this.common.presentToaster(ratingsAdded)
            this.reviewsModel = {
              description: '',
            }
            this.reting = 0
          }, 1000);
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

}
