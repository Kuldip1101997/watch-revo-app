import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-buy-tickets',
  templateUrl: './buy-tickets.page.html',
  styleUrls: ['./buy-tickets.page.scss'],
})
export class BuyTicketsPage implements OnInit {
  currency: any;
  mainTotal: any = 0;
  successpopup: any = false;
  ticketsList: any = [
    {
      img: '../../../assets/images/bronze_ticket.png',
      price: 100,
      qty: 0,
      total: 0,
      type: 'Bronze'
    },
    {
      img: '../../../assets/images/silver_ticket.png',
      price: 1000,
      qty: 0,
      total: 0,
      type: 'Silver'
    },
    {
      img: '../../../assets/images/gold_ticket.png',
      price: 10000,
      qty: 0,
      total: 0,
      type: 'Gold'
    },
    {
      img: '../../../assets/images/platinam_ticket.png',
      price: 100000,
      qty: 0,
      total: 0,
      type: 'Platinam'
    },
    {
      img: '../../../assets/images/diamond_ticket.png',
      price: 1000000,
      qty: 0,
      total: 0,
      type: 'Diamond'
    },
  ]
  alertButtons = [
    {
      text: 'Ok',
      cssClass: 'alert-button-confirm',
      handler: () => { this.successpopup = false }

    },
    {
      text: 'Buy Lottery',
      cssClass: 'alert-button-confirm',
      handler: () => { this.navCtrl.navigateForward(['/tabs/lottery']) }
    },
  ];
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) {
    this.currency = this.common?.currency
  }

  ngOnInit() {
  }

  goBack() {
    this.navCtrl.back();
  }

  chackQty() {
    console.log(this.mainTotal)
    this.mainTotal = this.ticketsList?.reduce(
      (accumulator: any, currentValue: any) => accumulator + Number(currentValue?.total || 0),
      0,
    );
  }


  removeItem(item: any) {
    if (item.qty > 0) {
      item.qty = item.qty - 1;
      item.total = item.qty * item.price;
    }
    this.chackQty()
  }

  addItem(item: any) {
    item.qty = item.qty + 1;
    item.total = item.qty * item.price;
    this.chackQty()
  }

  addQtyTotal(item: any) {
    console.log('sbdsbd', item);
    item.total = item.qty * item.price;
    this.chackQty()
  }

  updateWallet() {

    let data: any = {
      Bronze: 0,
      Silver: 0,
      Gold: 0,
      Platinam: 0,
      Diamond: 0
    }
    this.ticketsList.forEach((element: any) => {
      data[element.type] = element.qty
    });
    console.log(data);
    this.common.showLoading();
    this.service.updateWallet(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        if (res.status) {
          // this.successpopup = true;
          this.successpopups();
          this.ticketsList = [
            {
              img: '../../../assets/images/bronze_ticket.png',
              price: 100,
              qty: 0,
              total: 0,
              type: 'Bronze'
            },
            {
              img: '../../../assets/images/silver_ticket.png',
              price: 1000,
              qty: 0,
              total: 0,
              type: 'Silver'
            },
            {
              img: '../../../assets/images/gold_ticket.png',
              price: 10000,
              qty: 0,
              total: 0,
              type: 'Gold'
            },
            {
              img: '../../../assets/images/platinam_ticket.png',
              price: 100000,
              qty: 0,
              total: 0,
              type: 'Platinam'
            },
            {
              img: '../../../assets/images/diamond_ticket.png',
              price: 1000000,
              qty: 0,
              total: 0,
              type: 'Diamond'
            },
          ]
          // this.navCtrl.navigateForward(['/tabs/edit-profile'])
        }
        // this.common.presentToaster(res?.data?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  async successpopups() {
    this.successpopup = true;
    this.alertButtons = [
      {
        // text: 'Ok',
        text: await this.common.returnTranslate('Ok'),
        cssClass: 'alert-button-confirm',
        handler: () => { this.successpopup = false }

      },
      {
        // text: 'Buy Lottery',
        text: await this.common.returnTranslate('Buy Lottery'),
        cssClass: 'alert-button-confirm',
        handler: () => { this.navCtrl.navigateForward(['/tabs/lottery']) }
      },
    ];
  }
}
