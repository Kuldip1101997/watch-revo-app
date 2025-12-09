import { Injectable } from '@angular/core';
// import { CommonService } from '../common.service';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { environment } from 'src/environments/environment.prod';
import { CommonService } from './common.service';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  constructor(
    private common: CommonService,
    private http: HttpClient,
  ) { }

  login(data: any) {
    const url = `${environment.url}login`;
    return this.http.post(url, data);
  }

  signUp(data: any) {
    const url = `${environment.url}signup`;
    return this.http.post(url, data);
  }

  sendOTP(data: any) {
    const url = `${environment.url}sendOTP`;
    return this.http.post(url, data);
  }

  verifyOtp(data: any) {
    const url = `${environment.url}verifyOTP`;
    return this.http.post(url, data);
  }

  changePassword(data: any) {
    const url = `${environment.url}changePassword`;
    return this.http.post(url, data);
  }

  fileupload(data: any) {
    const url = `user/fileupload`;
    return this.common.post(url, data);
  }

  getProfile(id?: any) {
    const url = `getProfile`;
    let data = new HttpParams()
    if (id) {
      data = data.append('userId', id)
    }
    return this.common.get(url, data);
  }

  updateProfile(data: any) {
    const url = `updateProfile`;
    return this.common.post(url, data);
  }

  createInquery(data: any) {
    const url = `createInquery`;
    return this.common.post(url, data);
  }

  getsetting() {
    const url = `getSetting`;
    return this.common.get(url);
  }

  productSearch(text: any) {
    const url = `productSearch?key=${text}`;
    return this.common.get(url,);
  }

  getCategory() {
    const url = `getCategory`;
    return this.common.get(url);
  }

  getProduct() {
    const url = `getProduct`;
    return this.common.get(url);
  }

  getProductBycategory(id: any) {
    const url = `getProductBycategory/${id}`;
    return this.common.get(url);
  }

  toggleFavourite(id: any) {
    const url = `toggleFavourite/${id}`;
    return this.common.get(url);
  }

  getProductById(id: any) {
    const url = `getProductById/${id}`;
    return this.common.get(url);
  }

  createReview(data: any) {
    const url = `createReview`;
    return this.common.post(url, data);
  }

  getFavouriteProduct() {
    const url = `getFavouriteProduct`;
    return this.common.get(url);
  }

  getLottery(data?: any) {
    let d = new HttpParams();

    if (data) {
      if (data?.userID) {
        d = d.append('userid', data?.userID);
      }

      d = d.append('page', data?.page);
      d = d.append('type', data?.type);
      d = d.append('limit', data?.limit);
    }

    const url = `getLottery`;
    return this.common.get(url, d);
  }

  getLotteryById(id: any) {
    const url = `getLotteryById/${id}`;
    return this.common.get(url);
  }

  createProductRquest(data: any) {
    const url = `createProductRquest`;
    return this.common.post(url, data);
  }

  requestLottery(data: any) {
    const url = `requestLottery`;
    return this.common.post(url, data);
  }

  updateWallet(data: any) {
    const url = `updateWallet`;
    return this.common.post(url, data);
  }

  getRequestLottery() {
    const url = `getRequestLottery`;
    return this.common.get(url);
  }

  getNotification() {
    const url = `getNotification`;
    return this.common.get(url);
  }

  termsAndPolicy() {
    const url = 'content';
    return this.common.get(url);
  }

  getProductRequestbyUser() {
    const url = `getProductRequestbyUser`;
    return this.common.get(url);
  }

  createReviews(data: any) {
    const url = `giverate`;
    return this.common.post(url, data);
  }

  getProductRequest(id: any) {
    const url = `getProductRequest/${id}`;
    return this.common.get(url);
  }

  getLotteryWinnerListByUser() {
    const url = `getLotteryWinnerListByUser`;
    return this.common.get(url);
  }

  getLotteryAllWinners() {
    const url = `getLotteryAllWinners`;
    return this.common.get(url);
  }

  getRequestLotteryByUser(limit?: any, page?: any) {
    let data = new HttpParams()
    if (limit) {
      data = data.append('limit', limit);
      data = data.append('page', page)
    }
    const url = `getRequestLotteryByUser`;
    return this.common.get(url, data);
  }

  // sendOTPForSignUp(data: any) {
  //   const url = `${environment.url}sendOTPForSignUp`;
  //   return this.http.post(url, data);
  // }

  // sendOTP(data: any) {
  //   const url = `${environment.url}sendOTP`;
  //   return this.http.post(url, data);
  // }

  // signUp(data: any) {
  //   const url = `${environment.url}signUp`;
  //   return this.http.post(url, data);
  // }

  // // sendOTP(data: any) {
  // //   const url = `${environment.url}sendOTP`;
  // //   return this.http.post(url, data);
  // // }

  // verifyOtp(data: any) {
  //   const url = `${environment.url}verifyOTP`;
  //   return this.http.post(url, data);
  // }

  // fileupload(data: any) {
  //   const url = `user/fileupload`;
  //   return this.common.post(url, data);
  // }

  // getProfile() {
  //   const url = `getProfile`;
  //   return this.common.get(url,);
  // }

  // updateProfile(data: any) {
  //   const url = `updateProfile`;
  //   return this.common.post(url, data);
  // }

  // createInstitutes(data: any) {
  //   const url = `${environment.url}createInstitutes`;
  //   return this.http.post(url, data);
  // }

  // getInstitutes() {
  //   const url = `getInstitute`;
  //   return this.common.get(url);
  // }

  // getInstituteById(id: any) {
  //   const url = `getInstituteById/${id}`;
  //   return this.common.get(url);
  // }

  // getCategoryPersonal(type: any) {
  //   const url = `getCategory/${type}`;
  //   return this.common.get(url);
  // }

  // getInstitutesByCategoryId(id: any) {
  //   const url = `getInstitutesByCategoryId/${id}`;
  //   return this.common.get(url);
  // }

  // donationAmount(data: any) {
  //   const url = `${environment.url}donationAmount`;
  //   return this.http.post(url, data);
  // }

  // createReview(data: any) {
  //   const url = `${environment.url}createReview`;
  //   return this.http.post(url, data);
  // }

  // getInTouch(data: any) {
  //   const url = `${environment.url}getInTouch `;
  //   return this.http.post(url, data);
  // }

  // getnotification() {
  //   const url = `getnotification`;
  //   return this.common.get(url);
  // }

  // instituteSearch(data: any) {
  //   const url = `instituteSearch`;
  //   return this.common.get(url, data);
  // }

  // userDonationTotal() {
  //   const url = `userDonationTotal`;
  //   return this.common.get(url);
  // }

  // getNearByInstitute(data: any) {
  //   const url = `${environment.url}getNearByInstitute`;
  //   return this.http.post(url, data);
  // }

  // getDonateByUserId(id: any, e: any) {
  //   const url = `getDonateByUserId/${id}?key=${e}`;
  //   return this.common.get(url);
  // }


}
