import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { getName } from 'ionicons/dist/types/components/icon/utils';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-contact-us',
  templateUrl: './contact-us.page.html',
  styleUrls: ['./contact-us.page.scss'],
})
export class ContactUsPage implements OnInit {
  contactModel: any = {
    name: "",
    phone: "",
    email: "",
    subject: "",
    orderid: "",
    description: "",
  }
  submitted: any = false;
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) { }

  ngOnInit() {
  }

  goBack() {
    this.navCtrl.back();
  }

  createInquery(contactForm: any) {
    if (contactForm.form.invalid) {
      this.submitted = true
      return
    }

    this.common.showLoading();
    this.service.createInquery(this.contactModel).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        if (res?.status) {
          this.submitted = false
          this.common.presentToaster(res.data.message)
          this.navCtrl.navigateRoot(['/tabs/my-account'])
          this.contactModel = {
            name: "",
            phone: "",
            email: "",
            subject: "",
            orderid: "",
            description: "",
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

}
