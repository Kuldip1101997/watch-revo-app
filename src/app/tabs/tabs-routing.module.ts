import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'home',
        loadChildren: () => import('../pages/home/home.module').then(m => m.HomePageModule)
      },
      {
        path: 'winning-result',
        loadChildren: () => import('../pages/winning-result/winning-result.module').then(m => m.WinningResultPageModule)
      },
      {
        path: 'lottery',
        loadChildren: () => import('../pages/lottery/lottery.module').then(m => m.LotteryPageModule)
      },
      {
        path: 'notification',
        loadChildren: () => import('../pages/notification/notification.module').then(m => m.NotificationPageModule)
      },
      {
        path: 'my-account',
        loadChildren: () => import('../pages/my-account/my-account.module').then(m => m.MyAccountPageModule)
      },
      {
        path: 'lottery-details',
        loadChildren: () => import('../pages/lottery-details/lottery-details.module').then(m => m.LotteryDetailsPageModule)
      },
      {
        path: 'favourite-product',
        loadChildren: () => import('../pages/favourite-product/favourite-product.module').then(m => m.FavouriteProductPageModule)
      },
      {
        path: 'purchased-gacha-ticket',
        loadChildren: () => import('../pages/purchased-gacha-ticket/purchased-gacha-ticket.module').then(m => m.PurchasedGachaTicketPageModule)
      },
      {
        path: 'contact-us',
        loadChildren: () => import('../pages/contact-us/contact-us.module').then(m => m.ContactUsPageModule)
      },
      {
        path: 'profile',
        loadChildren: () => import('../pages/profile/profile.module').then(m => m.ProfilePageModule)
      },
      {
        path: 'edit-profile',
        loadChildren: () => import('../pages/edit-profile/edit-profile.module').then(m => m.EditProfilePageModule)
      },
      {
        path: 'buy-tickets',
        loadChildren: () => import('../pages/buy-tickets/buy-tickets.module').then(m => m.BuyTicketsPageModule)
      },
      {
        path: '',
        redirectTo: '/tabs/home',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '',
    redirectTo: '/tabs/tab1',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class TabsPageRoutingModule { }
