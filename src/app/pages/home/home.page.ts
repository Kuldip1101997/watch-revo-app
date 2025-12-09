import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {
  productData: any = [];
  serchData: any = '';
  settingData: any = [];
  selectedCategories: any = 'DAYTONA'
  categoriesList: any = [];
  profileData: any = {}

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.getCategory();
    this.getProduct();
  }

  selectCategories(e: any) {
    console.log(e)
    this.selectedCategories = e.name;
    this.getProductBycategory(e?._id)
  }

  getCategory() {
    this.common.showLoading();
    this.service.getCategory().subscribe(
      (res: any) => {
        this.common.hideLoading();
        // console.log(res);
        this.categoriesList = res.data;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  getProduct() {
    this.common.showLoading();
    this.service.getProduct().subscribe(
      (res: any) => {
        this.common.hideLoading();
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

  getProductBycategory(id: any) {
    this.common.showLoading();
    this.service.getProductBycategory(id).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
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

  productSearch(e: any) {
    // this.common.showLoading();
    this.service.productSearch(e).subscribe(
      (res: any) => {
        // this.common.hideLoading();
        console.log(res);
        this.productData = res.data;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        // this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }
}
