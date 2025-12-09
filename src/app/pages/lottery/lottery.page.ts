import { Component, OnInit } from '@angular/core';
import { InfiniteScrollCustomEvent, NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-lottery',
  templateUrl: './lottery.page.html',
  styleUrls: ['./lottery.page.scss'],
})
export class LotteryPage implements OnInit {
  progress: any = 0;
  settingData: any = [];
  lotteryData: any = [];
  userDetail: any;
  currency: any;
  cartTotal: any = 0;
  cartItem: any = 0;
  isAlertOpen = false;
  lotteryList: any = {};
  page: any = 1;
  limit: any = 5;
  currentdata: any = []
  type: any = 'all'

  rankType: any = {
    Bronze: ['Bronze'],
    Silver: ['Bronze', 'Silver'],
    Gold: ['Bronze', 'Silver', 'Gold'],
    Platinam: ['Bronze', 'Silver', 'Gold', 'Platinam'],
    Diamond: ['Bronze', 'Silver', 'Gold', 'Platinam', 'Diamond'],
  }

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
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
      if (this.userDetail?._id) {
        this.getProfile();
      }

    }

    this.getLottery()
  }

  onIonInfinite(event: InfiniteScrollCustomEvent) {
    if (this.currentdata.length === this.limit) {
      this.page = this.page + 1;
      this.getLottery(event)
      // this.getRequestLotteryByUser(event);
    } else {
      event.target.complete();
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

  chackQty() {
    // this.cartTotal = this.lotteryData?.reduce(
    //   (accumulator: any, currentValue: any) => accumulator + Number(currentValue?.total || 0),
    //   0,
    // );

    console.log(this.cartTotal)

    this.cartItem = this.lotteryData?.reduce(
      (accumulator: any, currentValue: any) => accumulator + Number(currentValue?.qty || 0),
      0,
    );

    console.log(this.cartItem)
  }

  removeItem(item: any) {
    if (item.qty > 1) {
      item.qty = item.qty - 1
      item.total = item.qty * item.price
    }
    this.chackQty()
    localStorage.setItem('addCartDetail', JSON.stringify(this.lotteryData))
  }

  addItem(item: any) {
    item.qty = item.qty + 1
    item.total = item.qty * item.price
    this.chackQty()
    localStorage.setItem('addCartDetail', JSON.stringify(this.lotteryData))
  }

  addQtyTotal(item: any) {
    console.log('sbdsbd', item)
    item.total = item.qty * item.price;
    this.chackQty()
    localStorage.setItem('addCartDetail', JSON.stringify(this.lotteryData))
  }

  lotteryDetailsPage(id: any) {
    this.navCtrl.navigateForward(['/tabs/lottery-details'], {
      queryParams: { lottery_id: id },
    });
    // this.navCtrl.navigateForward(['/tabs/lottery-details'])
  }

  buyPricePage() {
    this.navCtrl.navigateForward(['/tabs/buy-price'])
  }

  getLottery(event?: any, types?: any) {
    if (types) {
      this.type = types;
      this.page = 1;
      this.lotteryData = [];
    }
    if (!event) {
      this.common.showLoading();
    }
    const data = {
      userID: this.userDetail?._id,
      type: this.type,
      limit: this.limit,
      page: this.page
    }
    this.service.getLottery(data).subscribe(
      (res: any) => {
        console.log(res);
        console.log(this.lotteryData?.qty);
        if (event) {
          event.target.complete();
        } else {
          this.common.hideLoading();
        }
        this.currentdata = res.data;

        this.currentdata.forEach((element: any) => {
          element.progress = Math.round((((element?.soldTicket || 0) * 100) / element?.capacity)).toFixed(2);
          element.qty = 1;
          element.total = element.price;
          // this.cartTotal = element.price;
          console.log(element.price)
        });
        this.lotteryData = this.lotteryData.concat(this.currentdata);
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  async requestLottery(item: any,) {
    console.log(item)
    if (!this.userDetail?.rank_type) {
      const logins = await this.common.returnTranslate('Login required');
      this.common.presentToaster(logins);
      // 'Login required'
      this.navCtrl.navigateRoot(['/sign-in']);
      return
    }
    console.log(item)
    if (!this.rankType[this.userDetail?.rank_type].includes(item.rank_type)) {
      // console.log(`You can buy only ${this.rankType[this.userDetail?.rank_type].toString()} rank-type lottery.`)
      const youCan = await this.common.returnTranslate(`You can buy only ${this.rankType[this.userDetail?.rank_type].toString()} rank-type lottery.`);
      // const rankTypes = await this.common.returnTranslate('rank-type lottery.');
      this.common.presentToaster(youCan);
      return
    }

    if (item?.qty < 1) {
      const quantitys = await this.common.returnTranslate('Quantity is required');
      this.common.presentToaster(quantitys)
      return
      // 'Quantity is required'
    }

    const data: any = {
      user: this.userDetail?._id,
      lottery: item?._id,
      total: item?.total,
      quantity: item.qty
    }
    console.log(data)
    // return
    this.common.showLoading();
    this.service.requestLottery(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.isAlertOpen = true;
        // this.navCtrl.navigateForward(['/tabs/buy-price'])
        // this.common.presentToaster(res?.data?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        // this.common.presentToaster(err?.error?.data?.message);
      }
    );
  }

  handleChange(e: any) {
    console.log(e)
  }

}
