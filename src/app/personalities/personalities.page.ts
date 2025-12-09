import { Component, OnInit } from '@angular/core';
import { PersonalityStorageService } from '../services/personality-storage.service';
import { Personality } from '../models/personality-data';
import { ModalController, AlertController } from '@ionic/angular';
import {PersonalityDetailsComponent} from "../personality-details/personality-details.component";
import {TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-personalities',
  templateUrl: './personalities.page.html',
  styleUrls: ['./personalities.page.scss'],
  standalone: false
})
export class PersonalitiesPage implements OnInit {
  personalities: Personality[] = [];

  constructor(
    private personalityStorageService: PersonalityStorageService,
    private modalController: ModalController,
    private alertController: AlertController,
    private translate: TranslateService
  ) {}

  ngOnInit(): void {
    this.loadPersonalities();
  }

  loadPersonalities(): void {
    this.personalityStorageService.getPersonalities().subscribe(
      (data: Personality[]) => {
        this.personalities = data;
      },
      (error) => {
        console.error('Fehler beim Laden der Persönlichkeiten:', error);
      }
    );
  }

  async openModal(personality: Personality): Promise<void> {
    const modal = await this.modalController.create({
      component: PersonalityDetailsComponent,
      componentProps: { personality },
      backdropDismiss: true
    });
    await modal.present();
    await modal.onWillDismiss();
    this.loadPersonalities();
  }

  async deletePersonality(personality: Personality): Promise<void> {
    const alert = await this.alertController.create({
      header: this.translate.instant('DELETE_CONFIRM'),
      message: this.translate.instant('DELETE_PERSONALITY_MESSAGE'),
      buttons: [
        {
          text: this.translate.instant('CANCEL'),
          role: 'cancel'
        },
        {
          text: this.translate.instant('DELETE'),
          handler: async () => {
            try {
              await this.personalityStorageService.deletePersonality(personality.id);
              this.loadPersonalities();
            } catch (error) {
              console.error('Fehler beim Löschen:', error);
            }
          }
        }
      ]
    });
    await alert.present();
  }

}
