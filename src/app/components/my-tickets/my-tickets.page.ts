import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-my-tickets',
  templateUrl: './my-tickets.page.html',
  styleUrls: ['./my-tickets.page.scss'],
})
export class MyTicketsPage implements OnInit {
  userDetail: any = {}
  constructor(
    private common: CommonService,
    private service: ServiceService,
    private navCtrl: NavController
  ) {

  }

  ngOnInit() {
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
      this.getProfile()
    }
  }

  onChange() {

  }

  gotobuticket() {
    this.navCtrl.navigateForward(['/tabs/buy-tickets'])
    // this.navCtrl.navigateForward(['/tabs/purchased-gacha-ticket'])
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

}
