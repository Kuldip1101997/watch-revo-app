import { Component, ElementRef, OnInit, QueryList, ViewChildren } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AnimationController, IonCard, Animation, NavController } from '@ionic/angular';

@Component({
  standalone: false,
  selector: 'app-winning',
  templateUrl: './winning.page.html',
  styleUrls: ['./winning.page.scss'],
})
export class WinningPage implements OnInit {
  @ViewChildren(IonCard, { read: ElementRef }) cardElements!: QueryList<ElementRef<HTMLIonCardElement>>;

  private cardB!: Animation | null;

  lotteryWinnerList: any;

  constructor(
    private animationCtrl: AnimationController,
    private route: ActivatedRoute,
    private navCtrl: NavController
  ) {
    this.route.queryParams.subscribe((params: any) => {
      console.log(params)
      this.lotteryWinnerList = JSON.parse(params.item)
      console.log(this.lotteryWinnerList);
      setTimeout(() => {
        this.navCtrl.back();
      }, 4000);
    });
  }

  ngOnInit() {

  }

  ngAfterViewInit() {
    const cardElB = this.cardElements.get(0);

    this.cardB = cardElB
      ? this.animationCtrl
        .create()
        .addElement(cardElB.nativeElement)
        .fill('none')
        .duration(1000)
        .keyframes([
          // { offset: 0, transform: 'scale(1)', opacity: '1' },
          { offset: 0, transform: 'scale(0) rotate(0)', opacity: '0.3', },
          { offset: 0.3, transform: 'scale(0.3) rotate(90deg)', opacity: '0.5' },
          { offset: 0.5, transform: 'scale(0.5) rotate(180deg)', opacity: '0.8' },
          { offset: 0.8, transform: 'scale(0.8) rotate(270deg)', opacity: '1' },
          { offset: 1, transform: 'scale(1) rotate(360deg)', opacity: '1' },
        ])
      : null;

    this.cardB?.play();
  }

  play() {
    this.cardB?.play();
  }
}
