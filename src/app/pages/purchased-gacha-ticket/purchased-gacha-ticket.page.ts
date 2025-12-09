import { Component, OnInit } from '@angular/core';
import { InfiniteScrollCustomEvent, NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import * as moment from 'moment';

@Component({
  standalone: false,
  selector: 'app-purchased-gacha-ticket',
  templateUrl: './purchased-gacha-ticket.page.html',
  styleUrls: ['./purchased-gacha-ticket.page.scss'],
})
export class PurchasedGachaTicketPage implements OnInit {
  requestLotteryData: any = [];
  moment: any = moment;
  page: any = 1;
  limit: any = 10;
  currentdata: any = []
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.getRequestLotteryByUser();
  }

  onIonInfinite(event: InfiniteScrollCustomEvent) {
    if (this.currentdata.length === this.limit) {
      this.page = this.page + 1;
      this.getRequestLotteryByUser(event);
    } else {
      event.target.complete();
    }
  }

  goBack() {
    this.navCtrl.back();
  }

  getRequestLotteryByUser(event?: any) {
    if (!event) {
      this.common.showLoading();
    }

    this.service.getRequestLotteryByUser(this.limit, this.page).subscribe(
      (res: any) => {

        console.log(res);
        if (event) {
          event.target.complete();
        } else {
          this.common.hideLoading();
        }
        this.currentdata = res.data;
        this.requestLotteryData = this.requestLotteryData.concat(this.currentdata);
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
