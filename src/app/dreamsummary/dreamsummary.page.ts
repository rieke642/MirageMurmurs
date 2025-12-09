import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DreamStorageService } from '../services/dream-storage.service';
import { ImageStorageService } from "../services/image-storage.service";
import { Dream } from "../models/dream-data";
import { DreamImageApiService } from "../services/dream-image-api.service";
import { AlertController } from "@ionic/angular";
import {TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-dreamsummary',
  templateUrl: './dreamsummary.page.html',
  styleUrls: ['./dreamsummary.page.scss'],
  standalone: false
})
export class DreamsummaryPage implements OnInit {
  dream: Dream = {
    title: '',
    date: '',
    description: '',
    scales: {
      positiveNegative: 0,
      creativeBoring: 0,
      emotionalDry: 0
    },
    interpretation: '',
    dreamImage: '',
    createdAt: new Date(),
    year: null,
    month: null,
    userId: ''
  };

  constructor(
    private router: Router,
    private dreamStorageService: DreamStorageService,
    private imageStorageService: ImageStorageService,
    private dreamImageApiService: DreamImageApiService,
    private alertController: AlertController,
    private translate: TranslateService
  ) {}

  ngOnInit(): void {
    this.loadDream();
  }

  async loadDream() {
    const dreamId = localStorage.getItem('dreamId');
    if (!dreamId) {
      console.warn('Keine Traum-ID im localStorage gefunden.');
      return;
    }

    try {
      const fetchedDream = await this.dreamStorageService.getDreamById(dreamId);
      if (fetchedDream) {
        fetchedDream.createdAt = new Date(fetchedDream.createdAt);
        this.dream = fetchedDream;
      } else {
        console.warn('Kein Traum mit dieser ID gefunden.');
      }
    } catch (error) {
      console.error('Fehler beim Laden des Traums aus der Datenbank:', error);
    }
  }



  async deleteImage(dream: Dream): Promise<void> {
    const alert = await this.alertController.create({
      header: this.translate.instant('DELETE_CONFIRM'),
      message: this.translate.instant('DELETE_IMAGE_MESSAGE'),
      buttons: [
        {
          text: this.translate.instant('CANCEL'),
          role: 'cancel'
        },
        {
          text: this.translate.instant('DELETE'),
          handler: async () => {
            try {
              await this.imageStorageService.deleteImage(dream.dreamImage);
              dream.dreamImage = '';
              await this.dreamStorageService.updateDream(dream);
            } catch (error) {
              console.error('Fehler beim Löschen:', error);
            }
          }
        }
      ]
    });
    await alert.present();
  }

  async deleteDream(): Promise<void> {
    const alert = await this.alertController.create({
      header: this.translate.instant('DELETE_CONFIRM'),
      message: this.translate.instant('DELETE_DREAM_MESSAGE'),
      buttons: [
        {
          text: this.translate.instant('CANCEL'),
          role: 'cancel'
        },
        {
          text: this.translate.instant('DELETE'),
          handler: async () => {
            try {
              if (this.dream.dreamImage && this.dream.dreamImage !== '') {
                await this.imageStorageService.deleteImage(this.dream.dreamImage);
              }
              await this.dreamStorageService.deleteDream(this.dream.dreamId);
              localStorage.removeItem('dreamId');
              await this.router.navigate(['/home']);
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
