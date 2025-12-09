import { Component, Input, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-products-card',
  templateUrl: './products-card.page.html',
  styleUrls: ['./products-card.page.scss'],
})
export class ProductsCardPage implements OnInit {
  @Input() item: any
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

  productDetailsPage() {
    console.log(this.item)
    // this.navCtrl.navigateForward(['/product-details'])
    this.navCtrl.navigateForward(['/product-details'], {
      queryParams: { pro_id: this.item?._id },
    });
  }

}
