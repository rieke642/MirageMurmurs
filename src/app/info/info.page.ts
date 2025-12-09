import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { TranslateService } from '@ngx-translate/core';
import { Storage } from '@ionic/storage-angular';
import {AlertController} from "@ionic/angular";

@Component({
  selector: 'app-info',
  templateUrl: 'info.page.html',
  styleUrls: ['info.page.scss'],
  standalone: false
})
export class InfoPage implements OnInit {
  notificationEnabled: boolean = false;
  selectedTime: string = '08:00';
  selectedLanguage: string = 'en';
  isStorageInitialized: boolean = false;

  constructor(
    private translate: TranslateService,
    private storage: Storage,
    private cdr: ChangeDetectorRef,
  private alertController: AlertController
  ) {}

  async ngOnInit() {
    await this.initStorage();
    this.cdr.detectChanges();
  }

  async initStorage() {
    await this.storage.create();

    const lang = await this.storage.get('language');
    this.selectedLanguage = lang || 'en';
    this.translate.use(this.selectedLanguage);

    const time = await this.storage.get('selectedTime');
    this.selectedTime = time || '08:00';

    const notificationStatus = await this.storage.get('notificationEnabled');
    this.notificationEnabled = notificationStatus !== null ? notificationStatus : false;

    this.isStorageInitialized = true;
  }

  changeLanguage() {
    this.storage.set('language', this.selectedLanguage);
    this.translate.use(this.selectedLanguage);
  }

  async updateTime() {
    await this.storage.set('selectedTime', this.selectedTime);
  }

  async updateNotificationStatus() {
    await this.storage.set('notificationEnabled', this.notificationEnabled);
  }

  getNotificationTime(): Date {
    const [hours, minutes] = this.selectedTime.split(':').map(Number);
    const now = new Date();
    now.setHours(hours, minutes, 0, 0);

    if (now <= new Date()) {
      now.setDate(now.getDate() + 1);
    }
    return now;
  }

  async openTimePicker() {
    const alert = await this.alertController.create({
      header: this.translate.instant('SELECT_TIME'),
      inputs: [
        {
          name: 'time',
          type: 'time',
          value: this.selectedTime,
          cssClass: 'custom-alert'
        }
      ],
      buttons: [
        {
          text: this.translate.instant('CANCEL'),
          role: 'cancel'
        },
        {
          text: this.translate.instant('OK'),
          handler: async (data) => {
            this.selectedTime = data.time;
            await this.updateTime();
          }
        }
      ],
      cssClass: 'custom-alert'
    });

    await alert.present();
  }


  async toggleNotification() {
    await this.updateNotificationStatus();

    const permission = await LocalNotifications.requestPermissions();
    if (permission.display !== 'granted') {
      console.log('Permission not granted for notifications.');
      return;
    }

    const notificationTime = this.getNotificationTime();

    if (this.notificationEnabled) {
      await LocalNotifications.schedule({
        notifications: [
          {
            id: 1,
            title: this.translate.instant('NOTIFICATION_TITLE'),
            body: this.translate.instant('NOTIFICATION_BODY'),
            schedule: {
              at: notificationTime,
              repeats: true,
            },
            smallIcon: 'assets/icon/icon.png',
          },
        ],
      });
      console.log('Notification scheduled for', notificationTime);
    } else {
      await LocalNotifications.cancel({ notifications: [{ id: 1 }] });
      await LocalNotifications.removeAllDeliveredNotifications();
      console.log('Notification canceled.');
    }
  }
}
