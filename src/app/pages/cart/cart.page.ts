import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { contryCode } from 'src/app/contryCode';
import { TranslateService } from '@ngx-translate/core';

@Component({
  standalone: false,
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
})
export class CartPage implements OnInit {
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
  productId: any;
  productIdData: any = [];
  imgData: any = [];
  cartTotal: any = 0;
  cartItem: any = 0;
  deliveryCharge: any;
  mainTotal: any;
  productData: any = {};
  currency: any;
  userDetail: any;
  allContryCode: any = [];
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
  selectedContry: any = {};

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute,
    private translate: TranslateService,
  ) {
    this.route.queryParams.subscribe((params: any) => {
      console.log(params)
      this.productId = params.pro_id;
      console.log(this.productId)
      this.getProductById()
    });

    this.currency = this.common?.currency
    console.log(this.currency)

    console.log(contryCode);
    this.allContryCode = contryCode;
    console.log(this.allContryCode);
  }

  ngOnInit() {
  }

  async ionViewWillEnter() {
    const userDetail = localStorage.getItem('userDetail')
    console.log(userDetail)
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }
    this.getProfile()
    console.log(await this.common.returnTranslate('Select Country'))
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
    // this.config.placeholder = await this.common.returnTranslate('Select Country')

  }

  selectionChanged(e: any) {
    console.log(e)
    this.selectedContry = e.value
  }

  getProfile() {
    this.common.showLoading();
    this.service.getProfile().subscribe(
      (res: any) => {
        this.common.hideLoading();
        if (res.status) {
          console.log(res);
          if (res?.data?.shiping_address) {
            this.shippingAddressModel = res?.data?.shiping_address;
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

  goBack() {
    this.navCtrl.back();
  }

  getProductById() {
    this.common.showLoading();
    this.service.getProductById(this.productId).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        res.data.qty = 1;
        this.productIdData = [res.data];
        this.imgData = res?.data?.image[0];
        console.log(this.productIdData)
        this.cartTotal = res.data?.price;
        this.productData = res.data;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  chackQty() {
    this.cartTotal = this.productIdData?.reduce(
      (accumulator: any, currentValue: any) => accumulator + Number(currentValue?.total || 0),
      0,
    );

    console.log(this.cartTotal)

    this.cartItem = this.productIdData?.reduce(
      (accumulator: any, currentValue: any) => accumulator + Number(currentValue?.qty || 0),
      0,
    );

    console.log(this.cartItem)
  }

  deleteItem(i: any) {
    if (i !== -1) {
      this.productIdData.splice(i, 1);
    }
    this.chackQty()
    localStorage.setItem('addCartDetail', JSON.stringify(this.productIdData))
  }

  removeItem(item: any) {
    if (item.qty > 1) {
      item.qty = item.qty - 1
      item.total = item.qty * item.price
    }
    this.chackQty()
    localStorage.setItem('addCartDetail', JSON.stringify(this.productIdData))
  }

  addItem(item: any) {
    item.qty = item.qty + 1
    item.total = item.qty * item.price
    this.chackQty()
    localStorage.setItem('addCartDetail', JSON.stringify(this.productIdData))
  }


  async createProductRquest(shippingAddressForm: any) {
    if (shippingAddressForm.form.invalid) {
      this.submitted = true
      return
    }

    if (this.shippingAddressModel.country.name === '' || typeof this.shippingAddressModel.country.name === 'undefined') {
      const countrys = await this.common.returnTranslate('Country is required.');
      console.log(countrys)
      this.common.presentToaster(countrys)
      // 'Country is required.'
      return
    }

    let datas: any = []
    datas.push({
      product: this.productData?._id,
      image: this.imgData,
      qty: this.productData?.qty,
      price: this.productData?.price,
      status: this.productData?.status,
    })
    const data: any = {
      productDetail: datas,
      shiping_address: this.shippingAddressModel,
      total: this.cartTotal,
    }
    console.log(data)
    this.common.showLoading();
    this.service.createProductRquest(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        this.shippingAddressModel = {
          email: "",
          saveInformation: false,
          firstName: "",
          lastName: "",
          pinCode: "",
          address: "",
          phoneNumber: "",
          description: "",
        }
        localStorage.removeItem('addCartDetail')
        setTimeout(() => {
          this.navCtrl.navigateForward(['/tabs/home'])
        }, 500);
        // this.common.presentToaster(res?.data?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.data?.message);
      }
    );
  }
}
