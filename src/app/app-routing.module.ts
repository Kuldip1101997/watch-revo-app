import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
const token = localStorage.getItem('token')

const routes: Routes = [
  {
    path: '',
    // redirectTo: token ? '/tabs/home' : '/sign-in',
    redirectTo: '/tabs/home',
    // redirectTo: '/sign-in',
    pathMatch: 'full'
  },
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule)
  },
  {
    path: 'home',
    loadChildren: () => import('./pages/home/home.module').then(m => m.HomePageModule)
  },
  {
    path: 'winning-result',
    loadChildren: () => import('./pages/winning-result/winning-result.module').then(m => m.WinningResultPageModule)
  },
  {
    path: 'lottery',
    loadChildren: () => import('./pages/lottery/lottery.module').then(m => m.LotteryPageModule)
  },
  {
    path: 'notification',
    loadChildren: () => import('./pages/notification/notification.module').then(m => m.NotificationPageModule)
  },
  {
    path: 'my-account',
    loadChildren: () => import('./pages/my-account/my-account.module').then(m => m.MyAccountPageModule)
  },
  {
    path: 'product-card',
    loadChildren: () => import('./components/product-card/product-card.module').then(m => m.ProductCardPageModule)
  },
  {
    path: 'product-details',
    loadChildren: () => import('./pages/product-details/product-details.module').then(m => m.ProductDetailsPageModule)
  },
  {
    path: 'cart',
    loadChildren: () => import('./pages/cart/cart.module').then(m => m.CartPageModule)
  },
  {
    path: 'lottery-details',
    loadChildren: () => import('./pages/lottery-details/lottery-details.module').then(m => m.LotteryDetailsPageModule)
  },
  {
    path: 'favourite-product',
    loadChildren: () => import('./pages/favourite-product/favourite-product.module').then(m => m.FavouriteProductPageModule)
  },
  {
    path: 'products-card',
    loadChildren: () => import('./components/products-card/products-card.module').then(m => m.ProductsCardPageModule)
  },
  {
    path: 'sign-in',
    loadChildren: () => import('./pages/sign-in/sign-in.module').then(m => m.SignInPageModule)
  },
  {
    path: 'sign-up',
    loadChildren: () => import('./pages/sign-up/sign-up.module').then(m => m.SignUpPageModule)
  },
  {
    path: 'forgot-password',
    loadChildren: () => import('./pages/forgot-password/forgot-password.module').then(m => m.ForgotPasswordPageModule)
  },
  {
    path: 'privacy-policy',
    loadChildren: () => import('./pages/privacy-policy/privacy-policy.module').then(m => m.PrivacyPolicyPageModule)
  },
  {
    path: 'terms-and-conditions',
    loadChildren: () => import('./pages/terms-and-conditions/terms-and-conditions.module').then(m => m.TermsAndConditionsPageModule)
  },
  {
    path: 'contact-us',
    loadChildren: () => import('./pages/contact-us/contact-us.module').then(m => m.ContactUsPageModule)
  },
  {
    path: 'purchased-gacha-ticket',
    loadChildren: () => import('./pages/purchased-gacha-ticket/purchased-gacha-ticket.module').then(m => m.PurchasedGachaTicketPageModule)
  },
  {
    path: 'won-in-gotcha',
    loadChildren: () => import('./pages/won-in-gotcha/won-in-gotcha.module').then(m => m.WonInGotchaPageModule)
  },
  {
    path: 'profile',
    loadChildren: () => import('./pages/profile/profile.module').then(m => m.ProfilePageModule)
  },
  {
    path: 'about-my-company',
    loadChildren: () => import('./pages/about-my-company/about-my-company.module').then(m => m.AboutMyCompanyPageModule)
  },
  {
    path: 'about-shipping',
    loadChildren: () => import('./pages/about-shipping/about-shipping.module').then(m => m.AboutShippingPageModule)
  },
  {
    path: 'specified-commercial-transactions',
    loadChildren: () => import('./pages/specified-commercial-transactions/specified-commercial-transactions.module').then(m => m.SpecifiedCommercialTransactionsPageModule)
  },
  {
    path: 'address-management',
    loadChildren: () => import('./pages/address-management/address-management.module').then(m => m.AddressManagementPageModule)
  },
  {
    path: 'purchased-item',
    loadChildren: () => import('./pages/purchased-item/purchased-item.module').then(m => m.PurchasedItemPageModule)
  },
  {
    path: 'orders-details',
    loadChildren: () => import('./pages/orders-details/orders-details.module').then(m => m.OrdersDetailsPageModule)
  },
  {
    path: 'winning-product',
    loadChildren: () => import('./pages/winning-product/winning-product.module').then(m => m.WinningProductPageModule)
  },
  {
    path: 'winning',
    loadChildren: () => import('./pages/winning/winning.module').then(m => m.WinningPageModule)
  },
  {
    path: 'my-tickets',
    loadChildren: () => import('./components/my-tickets/my-tickets.module').then(m => m.MyTicketsPageModule)
  },
  {
    path: 'edit-profile',
    loadChildren: () => import('./pages/edit-profile/edit-profile.module').then(m => m.EditProfilePageModule)
  },
  {
    path: 'carousel-card',
    loadChildren: () => import('./components/carousel-card/carousel-card.module').then(m => m.CarouselCardPageModule)
  },
  {
    path: 'buy-tickets',
    loadChildren: () => import('./pages/buy-tickets/buy-tickets.module').then(m => m.BuyTicketsPageModule)
  }

];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
