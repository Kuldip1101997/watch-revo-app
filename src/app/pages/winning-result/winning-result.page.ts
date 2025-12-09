import { Component, OnInit } from '@angular/core';
import { IonicSlides, NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-winning-result',
  templateUrl: './winning-result.page.html',
  styleUrls: ['./winning-result.page.scss'],
})
export class WinningResultPage implements OnInit {
  progress: any = 70;
  settingData: any = [];
  lotteryWinnerList: any = [];
  activeButton: any = 'My Winnings'
  allWinners: any = [];

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.getLotteryWinnerListByUser();
    this.getLotteryAllWinners();
  }

  winningBtn(type: any) {
    console.log(type)
    this.activeButton = type;
  }

  getLotteryWinnerListByUser() {
    this.common.showLoading();
    this.service.getLotteryWinnerListByUser().subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.lotteryWinnerList = res.data;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  getLotteryAllWinners() {
    this.common.showLoading();
    this.service.getLotteryAllWinners().subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.allWinners = res.data;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  winningPage(lotteryWinnerList: any) {
    this.navCtrl.navigateForward(['/winning'], {
      queryParams: { item: JSON.stringify(lotteryWinnerList) },
    });
  }

  editProfilePage(winningUserId: any) {
    this.navCtrl.navigateForward(['/edit-profile'], {
      queryParams: { winningUserId },
    });
  }
}
