import { Component } from '@angular/core';
import { register } from 'swiper/element/bundle';
import OneSignal from 'onesignal-cordova-plugin';
import { SafeArea } from 'capacitor-plugin-safe-area';
import { StatusBar, Style } from '@capacitor/status-bar';
import { CommonService } from './common.service';
import { TranslateService } from '@ngx-translate/core';
// import { SafeArea } from '@capacitor-community/safe-area';
// import { initialize } from '@capacitor-community/safe-area';
// import '@capacitor-community/safe-area';

// initialize();

// import { StatusBar, Style } from '@capacitor/status-bar';

register();

// import { SafeArea } from '@capacitor-community/safe-area';


@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  language: any;
  constructor(
    private common: CommonService,
    private translate: TranslateService,
  ) {
    this.language = localStorage.getItem('transLang');
    if (this.language && this.language != 'undefined') {
      this.translate.setDefaultLang(this.language);
      // if (this.language == 'en') {
      //   this.translate.setDefaultLang('en');
      // } else {
      //   this.translate.setDefaultLang('ja');
      // }
    } else {
      localStorage.setItem('transLang', 'ja');
      this.translate.setDefaultLang('ja');
    }

    this.statusBar()
    // this.safeArea();

    // // Remove this method to stop OneSignal Debugging
    // OneSignal.Debug.setLogLevel(6);

    // // Replace YOUR_ONESIGNAL_APP_ID with your OneSignal App ID
    // OneSignal.initialize("YOUR_ONESIGNAL_APP_ID");

    // OneSignal.Notifications.addEventListener('click', async (e) => {
    //   let clickData = await e.notification;
    //   console.log("Notification Clicked : " + clickData);
    // })

    // OneSignal.Notifications.requestPermission(true).then((success: Boolean) => {
    //   console.log("Notification permission granted " + success);
    // })

    SafeArea.getSafeAreaInsets().then(({ insets }) => {
      // console.log(insets.top);
      // document.documentElement.style.setProperty(
      //   `--safe-area-inset-top`,
      //   `${insets.top}px`,
      // );
    });

    SafeArea.getStatusBarHeight().then(({ statusBarHeight }) => {

      // console.log(statusBarHeight, 'statusbarHeight');
      document.documentElement.style.setProperty(
        `--safe-area-inset-top`,
        `${statusBarHeight}px`,
      );
    });


    // this.changedStatusbar()

  }

  // async changedStatusbar() {
  //   await SafeArea.addListener('safeAreaChanged', data => {
  //     const { insets } = data;
  //     console.log('knikjmoasjodsqodkq=>', insets)
  //     for (const [key, value] of Object.entries(insets)) {
  //       document.documentElement.style.setProperty(
  //         `--safe-area-inset-${key}`,
  //         `${value}px`,
  //       );
  //     }
  //   });
  // }

  async statusBar() {
    // StatusBar.setOverlaysWebView({ overlay: true });
    // await StatusBar.setBackgroundColor({ color: '#1B5D3B' });
    await StatusBar.setStyle({ style: Style.Dark });
  }


  // safeArea() {
  //   SafeArea.enable({
  //     config: {
  //       customColorsForSystemBars: true,
  //       statusBarColor: '#ffffff', // transparent
  //       statusBarContent: 'dark',
  //       navigationBarColor: '#ffffff', // transparent
  //       navigationBarContent: 'dark',
  //     },
  //   })
  // }


  // setupSafeArea() {
  //   SafeArea.enable({
  //     config: {
  //       customColorsForSystemBars: true,
  //       statusBarColor: '#00000000', // transparent
  //       statusBarContent: 'light',
  //       navigationBarColor: '#00000000', // transparent
  //       navigationBarContent: 'light',
  //     },
  //   });
  // }
}
