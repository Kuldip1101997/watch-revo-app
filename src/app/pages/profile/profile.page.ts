import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { contryCode } from 'src/app/contryCode';

@Component({
  standalone: false,
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage implements OnInit {
  profileModel: any = {
    surname: "",
    name: "",
    lastname: "",
    firstname: "",
    postalcode: "",
    prefectures: "",
    city: "",
    buildingname: "",
    phone: "",
    country: "",
  }
  selectedContry: any = '';
  submitted: any = false;
  isEdit: any = true;
  imagesSource: any;
  profileData: any = {};
  allContryCode: any = [];
  // selectedContry: any = {};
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
  contryCodes: any = '';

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
    // this.contryCodes = e?.value?.code
  }


  goBack() {
    this.navCtrl.back();
  }

  takePicture = async () => {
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
    // Convert the captured image to Base64
    const name = `${new Date().getTime()}.png`;
    const data = new FormData();
    data.append('file', blob, name);
    // this.common.showLoading();
    this.service.fileupload(data).subscribe(
      (res: any) => {
        // this.common.hideLoading();
        console.log(res);
        if (res.status) {
          this.imagesSource = res.data.file;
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
      // this.imagesSource = 'data:image/jpeg;base64,' + base64Data;
      // Now, you have the base64Data.
    };
    reader.readAsDataURL(blob);
  };

  getProfile() {
    this.common.showLoading();
    this.service.getProfile().subscribe(
      (res: any) => {
        this.common.hideLoading();
        if (res.status) {
          console.log(res);
          this.profileData = res.data
          this.profileModel = {
            surname: res?.data?.surname,
            name: res?.data?.name,
            lastname: res?.data?.lastname,
            firstname: res?.data?.firstname,
            postalcode: res?.data?.postalcode,
            prefectures: res?.data?.prefectures,
            city: res?.data?.city,
            buildingname: res?.data?.buildingname,
            phone: res?.data?.phone,
            country: res?.data?.country?.name,
          }

          // const d = contryCode.find((f: any) =>
          //   f.name === res.data.country
          // )
          // this.contryCodes = d?.code
          // this.selectedContry = d.name
          this.imagesSource = res.data?.profile;
          console.log(this.imagesSource)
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

  updateProfile(profileForm: any) {
    if (profileForm.form.invalid) {
      this.submitted = true
      return
    }


    // if (this.profileModel.country === '' || typeof this.profileModel.country.name === 'undefined') {
    //   this.common.presentToaster('Country is required.')
    //   return
    // }

    console.log(this.profileModel)
    const data = {
      surname: this.profileModel.surname,
      name: this.profileModel.name,
      lastname: this.profileModel.lastname,
      firstname: this.profileModel.firstname,
      postalcode: this.profileModel.postalcode,
      prefectures: this.profileModel.prefectures,
      city: this.profileModel.city,
      buildingname: this.profileModel.buildingname,
      phone: this.profileModel.phone,
      country: this.profileModel.country,
      profile: this.imagesSource,
    }
    console.log(data)
    this.common.showLoading();
    this.service.updateProfile(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        console.log(res);
        if (res.status) {
          this.getProfile()
          this.submitted = false;
          this.isEdit = true;
          this.navCtrl.navigateForward(['/tabs/edit-profile'])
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
