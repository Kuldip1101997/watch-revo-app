import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-sign-in',
  templateUrl: './sign-in.page.html',
  styleUrls: ['./sign-in.page.scss'],
})
export class SignInPage implements OnInit {
  signinModel: any = {
    email: '',
    password: '',
  }
  submitted: any = false;
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) { }

  ngOnInit() {
  }

  skip() {
    this.navCtrl.navigateRoot(['/tabs/home'])
  }

  forgetPasswordPage() {
    this.navCtrl.navigateForward(['/forgot-password'])
  }

  signUpPage() {
    this.navCtrl.navigateForward(['/sign-up'])
  }

  login(signinForm: any) {
    // this.navCtrl.navigateRoot(['/tabs/home'])
    // return
    if (signinForm.form.invalid) {
      this.submitted = true
      return
    }
    console.log(this.signinModel)
    const data = {
      username: this.signinModel.email,
      password: this.signinModel.password,
    }
    this.common.showLoading();
    this.service.login(data).subscribe(
      async (res: any) => {
        this.common.hideLoading();
        console.log(res);
        if (res?.status) {
          this.submitted = false;
          const login = await this.common.returnTranslate('You are successfully logged in');
          this.common.presentToaster(login)
          // 'You are successfully logged in'
          localStorage.setItem('token', res.data.token)
          localStorage.setItem('userDetail', JSON.stringify(res.data))
          this.navCtrl.navigateRoot(['/tabs/home'])
          this.signinModel = {
            email: '',
            password: '',
          }
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  privacyPolicyPage() {
    // window.open(
    //   'https://www.krytonline.com/privacy-policy', '_black'
    // );
    this.navCtrl.navigateForward(['/privacy-policy'])
  }

  termsAndConditionsPage() {
    // window.open(
    //   'https://www.krytonline.com/terms-condition', '_black'
    // );
    this.navCtrl.navigateForward(['/terms-and-conditions'])
  }
}
