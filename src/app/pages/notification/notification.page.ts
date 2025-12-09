import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import * as moment from 'moment';

@Component({
  standalone: false,
  selector: 'app-notification',
  templateUrl: './notification.page.html',
  styleUrls: ['./notification.page.scss'],
})
export class NotificationPage implements OnInit {
  notificationList: any = [];
  moment: any = moment;
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.getNotification();
  }

  lotteryAndProductDetailsPage(e: any) {
    console.log(e)
    if (e.type === 'lottery') {
      this.navCtrl.navigateForward(['/tabs/lottery-details'], {
        queryParams: { lottery_id: e.lottery },
      });
    } else if (e.type === 'product') {
      this.navCtrl.navigateForward(['/product-details'], {
        queryParams: { pro_id: e.product },
      });
    }
  }

  getNotification() {
    this.common.showLoading();
    this.service.getNotification().subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.notificationList = res.notificationList;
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
