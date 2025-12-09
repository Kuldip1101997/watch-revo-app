import { Component, OnInit, Input } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-product-card',
  templateUrl: './product-card.page.html',
  styleUrls: ['./product-card.page.scss'],
})
export class ProductCardPage implements OnInit {
  @Input() item: any;
  isFavourite: any = false;
  userDetail: any;
  currency: any;
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) {
    this.currency = this.common?.currency
    // console.log(this.currency)
  }

  ngOnInit() {
    // console.log(this.item)
    const userDetail = localStorage.getItem('userDetail')
    // console.log(userDetail)
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }
  }



  productDetailsPage() {
    console.log(this.item)
    // this.navCtrl.navigateForward(['/product-details'])
    this.navCtrl.navigateForward(['/product-details'], {
      queryParams: { pro_id: this.item?._id },
    });
  }

  toggleFavourite() {
    this.common.showLoading();
    this.service.toggleFavourite(this.item?._id).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.item = res?.data
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

}
