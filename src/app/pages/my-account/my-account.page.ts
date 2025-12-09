import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';
import { CommonService } from 'src/app/common.service';

@Component({
  standalone: false,
  selector: 'app-my-account',
  templateUrl: './my-account.page.html',
  styleUrls: ['./my-account.page.scss'],
})
export class MyAccountPage implements OnInit {
  openalert = false;
  deleteccountpopup = false;

  alertButtons = [
    {
      text: 'No',
      cssClass: 'alert-button-cancel',
      handler: () => { this.openalert = false }

    },
    {
      text: 'Yes',
      cssClass: 'alert-button-confirm',
      handler: () => { this.SignOut() }
    },
  ];


  alertButtonss = [
    {
      text: 'No',
      cssClass: 'alert-button-cancel',
      handler: () => { this.openalert = false }
    },
    {
      text: 'Yes',
      cssClass: 'alert-button-confirm',
      handler: () => { this.SignOut() }
    },
  ];
  userDetail: any;
  currency: any;
  langSelected: any;
  alert: any;
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private translate: TranslateService,
  ) {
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
    const lng = localStorage.getItem('transLang');
    this.langSelected = lng || 'ja'
  }

  handleChange(lang: any) {
    this.langSelected = lang
    this.translate.use(lang);
    console.log(lang)
    localStorage.setItem('transLang', lang);
  }

  tiktokLink() {
    window.open('https://www.tiktok.com/@watchrevo?_t=ZS-8vUr9WgHDWy&_r=1', '_black');
  }

  instagramLink() {
    window.open('https://www.instagram.com/watchrevo2023?igsh=MXN6czF0cDdqcmg4YQ%3D%3D&utm_source=qr', '_black');
  }

  purchasedGachaTicket() {
    this.navCtrl.navigateForward(['/tabs/purchased-gacha-ticket'])
  }

  purchasedItemPage() {
    this.navCtrl.navigateForward(['/purchased-item'])
  }

  winningProductPage() {
    this.navCtrl.navigateForward(['/tabs/winning-result'])
  }

  favouriteProduct() {
    this.navCtrl.navigateForward(['/tabs/favourite-product'])
  }

  addressManagementPage() {
    this.navCtrl.navigateForward(['/address-management'])
  }

  profilePage() {
    this.navCtrl.navigateForward(['/tabs/edit-profile'])
  }

  changeEmail() {
    this.navCtrl.navigateForward(['/tabs/change-email'])
  }

  aboutMyCompanyPage() {
    this.navCtrl.navigateForward(['/about-my-company'])
  }

  aboutShippingPage() {
    this.navCtrl.navigateForward(['/about-shipping'])
  }

  contactUs() {
    this.navCtrl.navigateForward(['/tabs/contact-us'])
  }

  termsAndConditionsPage() {
    this.navCtrl.navigateForward(['/terms-and-conditions'])
  }

  privacyPolicyPage() {
    this.navCtrl.navigateForward(['/privacy-policy'])
  }

  specifiedCommercialTransactionsPage() {
    this.navCtrl.navigateForward(['/specified-commercial-transactions'])
  }

  async logOut() {
    this.openalert = true
    this.alertButtons = [
      {
        text: await this.common.returnTranslate('No'),
        cssClass: 'alert-button-cancel',
        handler: () => { this.openalert = false }

      },
      {
        text: await this.common.returnTranslate('Yes'),
        cssClass: 'alert-button-confirm',
        handler: () => { this.SignOut() }
      },
    ];
  }

  async deleteAccountpopup() {
    this.deleteccountpopup = true
    this.alertButtonss = [
      {
        text: await this.common.returnTranslate('No'),
        cssClass: 'alert-button-cancel',
        handler: () => { this.openalert = false }
      },
      {
        text: await this.common.returnTranslate('Yes'),
        cssClass: 'alert-button-confirm',
        handler: () => { this.SignOut() }
      },
    ];
  }

  SignOut() {
    // localStorage.clear();
    localStorage.removeItem('token')
    localStorage.removeItem('userDetail')
    this.navCtrl.navigateRoot(['/sign-in']);
  }

  signInPage() {
    this.navCtrl.navigateRoot(['/sign-in']);
  }
}
