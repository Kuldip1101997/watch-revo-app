import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  standalone: false,
  selector: 'app-edit-profile',
  templateUrl: './edit-profile.page.html',
  styleUrls: ['./edit-profile.page.scss'],
})
export class EditProfilePage implements OnInit {
  userDetail: any;
  winningUserId: any;
  images: any = [
    {
      img: ''
    },
    {
      img: '',
    },
    {
      img: ''
    },
    {
      img: '',
    },
    {
      img: ''
    },
    {
      img: '',
    },
  ]
  description: any = '';
  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute,
  ) {
    this.route.queryParams.subscribe((params: any) => {
      console.log(params)
      this.winningUserId = params?.winningUserId
      this.getProfile()
    });
  }

  ngOnInit() {
    const userDetail = localStorage.getItem('userDetail')
    console.log(userDetail)
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }
    console.log(this.userDetail)
  }

  ionViewWillEnter() {
    const userDetail = localStorage.getItem('userDetail')
    console.log(userDetail)
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }
    console.log(this.userDetail)
  }

  close(e: any, i: any) {
    console.log(e)
    console.log(i)
    // this.images[i]
    if (i !== -1) {
      this.images.splice(i, 1);
      this.images.push({ img: '' })
    }
  }

  goBack() {
    this.navCtrl.back();
  }

  editProfilePage() {
    if (this.winningUserId) {
      return
    } else if (!this.winningUserId) {
      this.navCtrl.navigateForward(['/tabs/profile'])

    }
  }

  getProfile() {
    this.common.showLoading();
    this.service.getProfile(this.winningUserId).subscribe(
      (res: any) => {
        this.common.hideLoading();
        if (res.status) {
          console.log(res);
          this.userDetail = res?.data;
          if (res?.data?.my_images.length > 0) {
            if (this.winningUserId) {
              this.images = res?.data?.my_images.filter((f: any) => f.img !== '')
            } else {
              this.images = res?.data?.my_images
            }
          } else {
            if (this.winningUserId) {
              this.images = res?.data?.my_images.filter((f: any) => f.img !== '')
            }
          }
          if (res?.data?.description) {
            this.description = res?.data?.description
          }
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

  takePicture = async (i: any) => {
    if (this.winningUserId) {
      return
    }
    const image: any = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Uri,
      source: CameraSource.Prompt,
    });

    console.log(image);
    const response = await fetch(image.webPath);
    const blob = await response.blob();
    console.log(blob);
    const name = `${new Date().getTime()}.png`;
    const data = new FormData();
    data.append('file', blob, name);
    // this.common.showLoading();
    this.service.fileupload(data).subscribe(
      (res: any) => {
        // this.common.hideLoading();
        console.log(res);
        if (res.status) {
          // this.imagesSource = res.data.file;
          this.images[i].img = res.data.file
          this.common.presentToaster(res?.data?.message);
        }
      },
      (err) => {
        // this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
    const reader: any = new FileReader();
    reader.onloadend = () => {
      const base64Data = reader.result.split(',')[1];
    };
    reader.readAsDataURL(blob);
  };

  async updateProfile() {
    console.log(this.images)
    if (this.images[0].img === '') {
      const profiles = await this.common.returnTranslate("Profile image is required.");
      this.common.presentToaster(profiles)
      // "Profile image is required."
      return
    }

    // if (this.description === '') {
    //   this.common.presentToaster("Inquiry details is required.")
    //   return
    // }
    const data = {
      my_images: this.images,
      description: this.description,
      username: this.userDetail?.username
    }
    console.log(data)
    // return
    this.common.showLoading();
    this.service.updateProfile(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        if (res.status) {
          this.common.presentToaster(res?.data?.message)
          // this.navCtrl.navigateForward(['/tabs/edit-profile'])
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
