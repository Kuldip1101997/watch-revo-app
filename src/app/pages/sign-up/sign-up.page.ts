import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { contryCode } from 'src/app/contryCode';

@Component({
  standalone: false,
  selector: 'app-sign-up',
  templateUrl: './sign-up.page.html',
  styleUrls: ['./sign-up.page.scss'],
})
export class SignUpPage implements OnInit {
  signUpModel: any = {
    fullName: '',
    email: '',
    phoneNumber: '',
    country: '',
    password: '',
    otp: '',
  }
  paswordType: any = 'password'
  submitted: any = false;
  otpShow: any = false;
  token: any;
  allContryCode: any = [];
  selectedContry: any = {};
  config: any = {
    // displayFn: (item: any) => { return item.hello.world; }, //to support flexible text displaying for each item
    displayKey: "name", //if objects array passed which key to be displayed defaults to description
    search: true, //true/false for the search functionlity defaults to false,
    height: '200px', //height of the list so that if there are more no of items it can show a scroll defaults to auto. With auto height scroll will never appear
    placeholder: this.common.returnTranslate('Select Country'), // text to be displayed when no item is selected defaults to Select,
    customComparator: () => { },// a custom function using which user wants to sort the items. default is undefined and Array.sort() will be used in that case,
    limitTo: 0, // number thats limits the no of options displayed in the UI (if zero, options will not be limited)
    moreText: this.common.returnTranslate('more'), // text to be displayed whenmore than one items are selected like Option 1 + 5 more
    noResultsFound: this.common.returnTranslate('No results found!'), // text to be displayed when no items are found while searching
    searchPlaceholder: this.common.returnTranslate('Search'), // label thats displayed in search input,
    searchOnKey: 'name', // key on which search should be performed this will be selective search. if undefined this will be extensive search on all keys
    clearOnSelection: false,// clears search criteria when an option is selected if set to true, default is false
    inputDirection: 'ltr', // the direction of the search input can be rtl or ltr(default)
    // selectAllLabel: 'Select all', // label that is displayed in multiple selection for select all
    enableSelectAll: false, // enable select all option to select all available items, default is false
  };

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) {
    console.log(contryCode);
    this.allContryCode = contryCode;
    console.log(this.allContryCode);
  }

  ngOnInit() {
  }

  async ionViewWillEnter() {
    this.config = {
      // displayFn: (item: any) => { return item.hello.world; }, //to support flexible text displaying for each item
      displayKey: "name", //if objects array passed which key to be displayed defaults to description
      search: true, //true/false for the search functionlity defaults to false,
      height: '200px', //height of the list so that if there are more no of items it can show a scroll defaults to auto. With auto height scroll will never appear
      placeholder: await this.common.returnTranslate('Select Country'), // text to be displayed when no item is selected defaults to Select,
      customComparator: () => { },// a custom function using which user wants to sort the items. default is undefined and Array.sort() will be used in that case,
      limitTo: 0, // number thats limits the no of options displayed in the UI (if zero, options will not be limited)
      moreText: await this.common.returnTranslate('more'), // text to be displayed whenmore than one items are selected like Option 1 + 5 more
      noResultsFound: await this.common.returnTranslate('No results found!'), // text to be displayed when no items are found while searching
      searchPlaceholder: await this.common.returnTranslate('Search'), // label thats displayed in search input,
      searchOnKey: 'name', // key on which search should be performed this will be selective search. if undefined this will be extensive search on all keys
      clearOnSelection: false,// clears search criteria when an option is selected if set to true, default is false
      inputDirection: 'ltr', // the direction of the search input can be rtl or ltr(default)
      // selectAllLabel: 'Select all', // label that is displayed in multiple selection for select all
      enableSelectAll: false, // enable select all option to select all available items, default is false
    };
  }

  selectionChanged(e: any) {
    console.log(e)
    this.selectedContry = e.value
  }

  signInPage() {
    this.navCtrl.navigateForward(['/sign-in'])
  }

  validationForm(signUpForm: any) {
    if (signUpForm.form.invalid) {
      this.submitted = true
      return
    }

    // if (this.signUpModel.country.name === '' || typeof this.signUpModel.country.name === 'undefined') {
    //   this.common.presentToaster('Country is required.')
    //   return
    // }

    this.signUp()
    // if (this.otpShow) {
    //   this.signUp()
    // } else {
    //   this.sendOTPForSignUp()
    // }
  }

  signUp() {
    console.log(this.signUpModel)
    const data = {
      username: this.signUpModel.fullName,
      email: this.signUpModel.email,
      phone: this.signUpModel.phoneNumber,
      country: this.signUpModel.country,
      password: this.signUpModel.password,
      type: 'USER'
    }
    console.log(data)
    this.common.showLoading();
    this.service.signUp(data).subscribe(
      async (res: any) => {
        this.common.hideLoading();
        console.log(res);
        if (res.success) {
          this.submitted = false;
          const signUps = await this.common.returnTranslate('Congratulations! Your sign-up process was successful.');
          this.common.presentToaster(signUps)
          // 'Congratulations! Your sign-up process was successful.'
          this.navCtrl.navigateRoot(['/sign-in'])
          this.signUpModel = {
            fullName: '',
            email: '',
            phoneNumber: '',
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

  // sendOTPForSignUp() {
  //   console.log(this.signUpModel)
  //   const data = {
  //     phone: this.signUpModel.phoneNumber,
  //     email: this.signUpModel.email,
  //     type: 'signup',
  //   }
  //   this.common.showLoading();
  //   this.service.sendOTPForSignUp(data).subscribe(
  //     (res: any) => {
  //       this.common.hideLoading();
  //       console.log(res);
  //       if (res.success) {
  //         this.otpShow = true
  //         this.submitted = false
  //         this.common.presentToaster(res?.message)
  //         this.token = res.data.token
  //       }
  //     },
  //     (err) => {
  //       this.common.hideLoading();
  //       console.log(err);
  //       this.common.presentToaster(err?.error?.message);
  //     }
  //   );
  // }


  privacyPolicyPage() {
    this.navCtrl.navigateForward(['/privacy-policy'])
  }

  termsAndConditionsPage() {
    this.navCtrl.navigateForward(['/terms-and-conditions'])
  }
}
