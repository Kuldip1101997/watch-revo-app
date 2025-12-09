import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  standalone: false,
  selector: 'app-won-in-gotcha',
  templateUrl: './won-in-gotcha.page.html',
  styleUrls: ['./won-in-gotcha.page.scss'],
})
export class WonInGotchaPage implements OnInit {

  constructor(
    private navCtrl: NavController,
  ) { }

  ngOnInit() {
  }

  goBack() {
    this.navCtrl.back();
  }

}
