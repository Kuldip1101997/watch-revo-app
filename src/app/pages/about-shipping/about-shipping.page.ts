import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-about-shipping',
  templateUrl: './about-shipping.page.html',
  styleUrls: ['./about-shipping.page.scss'],
})
export class AboutShippingPage implements OnInit {
  aboutShippingContent: any;
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) { }

  ngOnInit() {
  }

  goBack() {
    this.navCtrl.back();
  }

  ionViewWillEnter() {
    this.termsAndPolicy();
  }

  termsAndPolicy() {
    this.common.showLoading();
    this.service.termsAndPolicy().subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.aboutShippingContent = res.data.aboutShipping;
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
