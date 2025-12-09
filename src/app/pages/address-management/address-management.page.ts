import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { contryCode } from 'src/app/contryCode';

@Component({
  standalone: false,
  selector: 'app-address-management',
  templateUrl: './address-management.page.html',
  styleUrls: ['./address-management.page.scss'],
})
export class AddressManagementPage implements OnInit {
  shippingAddressModel: any = {
    firstName: "",
    lastName: "",
    address_1: "",
    address_2: "",
    address_3: "",
    city: "",
    prefecture: "",
    pinCode: "",
    country: "",
    phoneNumber: "",
    email: "",
  }
  submitted: any = false;
  allContryCode: any = [];
  config: any = {
    // displayFn: (item: any) => { return item.hello.world; }, //to support flexible text displaying for each item
    displayKey: "name", //if objects array passed which key to be displayed defaults to description
    search: true, //true/false for the search functionlity defaults to false,
    height: '200px', //height of the list so that if there are more no of items it can show a scroll defaults to auto. With auto height scroll will never appear
    placeholder: 'Select Country', // text to be displayed when no item is selected defaults to Select,
    customComparator: () => { },// a custom function using which user wants to sort the items. default is undefined and Array.sort() will be used in that case,
    limitTo: 0, // number thats limits the no of options displayed in the UI (if zero, options will not be limited)
    moreText: 'more', // text to be displayed whenmore than one items are selected like Option 1 + 5 more
    noResultsFound: 'No results found!', // text to be displayed when no items are found while searching
    searchPlaceholder: 'Search', // label thats displayed in search input,
    searchOnKey: 'name', // key on which search should be performed this will be selective search. if undefined this will be extensive search on all keys
    clearOnSelection: false,// clears search criteria when an option is selected if set to true, default is false
    inputDirection: 'ltr', // the direction of the search input can be rtl or ltr(default)
    // selectAllLabel: 'Select all', // label that is displayed in multiple selection for select all
    enableSelectAll: false, // enable select all option to select all available items, default is false
  };
  selectedContry: any = {};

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

  ionViewWillEnter() {
    this.getProfile()
  }

  selectionChanged(e: any) {
    console.log(e)
    this.selectedContry = e.value
  }

  goBack() {
    this.navCtrl.back();
  }

  getProfile() {
    this.common.showLoading();
    this.service.getProfile().subscribe(
      (res: any) => {
        this.common.hideLoading();
        if (res.status) {
          console.log(res);
          this.shippingAddressModel = res?.data?.shiping_address
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  updateProfile(shippingAddressForm: any) {
    if (shippingAddressForm.form.invalid) {
      this.submitted = true
      return
    }

    if (this.shippingAddressModel.country.name === '' || typeof this.shippingAddressModel.country.name === 'undefined') {
      this.common.presentToaster('Country is required.')
      return
    }

    const data: any = {
      shiping_address: this.shippingAddressModel,
    }
    console.log(data)

    this.common.showLoading();
    this.service.updateProfile(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        if (res.status) {
          this.getProfile()
          this.submitted = false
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

}
