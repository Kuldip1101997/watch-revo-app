import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-lottery-details',
  templateUrl: './lottery-details.page.html',
  styleUrls: ['./lottery-details.page.scss'],
})
export class LotteryDetailsPage implements OnInit {
  progress: any = 0;
  productPrice = [
    {
      stude: "4th",
      price: "500,000pt",
      person: "1 Person",
    },
    {
      stude: "5th",
      price: "300,000pt",
      person: "2 Person",
    },
    {
      stude: "6th",
      price: "100,000pt",
      person: "3 Person",
    },
    {
      stude: "7th",
      price: "80,000pt",
      person: "4 Person",
    },
    {
      stude: "8th",
      price: "50,000pt",
      person: "5 Person",
    },
    {
      stude: "9th",
      price: "30,000pt",
      person: "6 Person",
    },
    {
      stude: "10th",
      price: "10,000pt",
      person: "7 Person",
    },
    {
      stude: "11th",
      price: "1,000pt",
      person: "8 Person",
    },
  ]

  rankType: any = {
    Bronze: ['Bronze'],
    Silver: ['Bronze', 'Silver'],
    Gold: ['Bronze', 'Silver', 'Gold'],
    Platinam: ['Bronze', 'Silver', 'Gold', 'Platinam'],
    Diamond: ['Bronze', 'Silver', 'Gold', 'Platinam', 'Diamond'],
  }

  settingData: any = [];
  lotteryIdData: any = [];
  lotteryId: any;
  lotteryData: any = {};
  userDetail: any;
  currency: any;
  lotteryList: any = [];
  cartTotal: any = 0;
  cartItem: any = 0;
  isAlertOpen = false;
  lotteryLists: any = {};
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute,
  ) {
    this.route.queryParams.subscribe((params: any) => {
      console.log(params)
      this.lotteryId = params.lottery_id;
      console.log(this.lotteryId)
      if (this.lotteryId) {
        this.getLotteryById()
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
    }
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

  addQtyTotal(item: any) {
    console.log('sbdsbd', item)
    item.total = item.qty * item.price;
    this.chackQty()
    localStorage.setItem('addCartDetail', JSON.stringify(this.lotteryData))
  }

  addItem(item: any) {
    item.qty = item.qty + 1
    item.total = item.qty * item.price
    this.chackQty()
    localStorage.setItem('addCartDetail', JSON.stringify(this.lotteryData))
  }

  buyPricePage() {
    this.navCtrl.navigateForward(['/tabs/buy-price'])
  }

  getLotteryById() {
    this.common.showLoading();
    this.service.getLotteryById(this.lotteryId).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        res.data.qty = 1;
        this.lotteryIdData = res.data?.prize;
        this.lotteryData = res.data;
        this.lotteryList = [res.data];
        this.cartTotal = res?.data?.price;
        console.log(this.cartTotal)
        this.lotteryData.progress = Math.round((((this.lotteryData?.soldTicket || 0) * 100) / this.lotteryData?.capacity)).toFixed(2)

      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  async requestLottery(item: any) {
    if (!this.userDetail?.rank_type) {
      const logins = await this.common.returnTranslate('Login required');
      this.common.presentToaster(logins);
      // 'Login required'
      this.navCtrl.navigateRoot(['/sign-in']);
      return
    }
    console.log(item)
    if (!this.rankType[this.userDetail?.rank_type].includes(item.rank_type)) {
      const youCan = await this.common.returnTranslate(`You can buy only ${this.rankType[this.userDetail?.rank_type].toString()} rank-type lottery.`);
      this.common.presentToaster(youCan);
      return
    }

    const data: any = {
      user: this.userDetail?._id,
      lottery: item?._id,
      total: this.cartTotal,
      quantity: this.lotteryData.qty,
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

}
