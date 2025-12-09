import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DreamAnalyseApiService } from '../services/dream-analyse-api.service';
import { DreamImageApiService } from "../services/dream-image-api.service";
import { PersonalityStorageService } from '../services/personality-storage.service';
import { Personality } from "../models/personality-data";
import { Dream } from "../models/dream-data";
import {TranslateService} from "@ngx-translate/core";
import {DreamStorageService} from "../services/dream-storage.service";
import {ImageStorageService} from "../services/image-storage.service";
import {AuthService} from "../services/auth.service";
import {AlertController} from "@ionic/angular";
import {take} from "rxjs";
import {MAT_DATE_LOCALE} from "@angular/material/core";

@Component({
    selector: 'app-createdream',
    templateUrl: './createdream.page.html',
    styleUrls: ['./createdream.page.scss'],
    providers: [{ provide: MAT_DATE_LOCALE, useValue: 'de-DE' }],
    standalone: false
})
export class CreatedreamPage implements OnInit {
  dream: Dream = {
    dreamId: '',
    title: '',
    date: '',
    description: '',
    scales: {
      positiveNegative: 0,
      creativeBoring: 0,
      emotionalDry: 0,
    },
    interpretation: '',
    dreamImage: '',
    createdAt: new Date(),
    year: 0,
    month: '',
    userId: '',
  };
  isLoading: boolean = false;
  personalities: Personality[] = [];
  selectedPersonalitiesIds: string[] = [];
  occupiedDates: Set<string> = new Set();
  selectedDate: Date = new Date();

  constructor(
    private router: Router,
    private dreamService: DreamAnalyseApiService,
    private dreamImageApiService: DreamImageApiService,
    private personalityStorageService: PersonalityStorageService,
    private translate: TranslateService,
    private dreamStorageService: DreamStorageService,
    private imageStorageService: ImageStorageService,
    private authService: AuthService,
    private alertController: AlertController
  ) {}

  ngOnInit(): void {
    this.loadPersonalities();
    this.loadOccupiedDates();
  }

  loadPersonalities(): void {
    this.personalityStorageService.getPersonalities().subscribe(
      (data) => {
        this.personalities = data;
      },
      (error) => {
        console.error('Fehler beim Laden der Persönlichkeiten:', error);
      }
    );
  }

  disableOccupiedDates = (d: Date | null): boolean => {
    if (!d) return true;
    const dateStr = d.toISOString().split('T')[0];
    const todayStr = new Date().toISOString().split('T')[0];
    return !(this.occupiedDates.has(dateStr) || dateStr > todayStr);
  };

  dateClass = (d: Date): string => {
    const dateStr = d.toISOString().split('T')[0];
    const todayStr = new Date().toISOString().split('T')[0];
    const isOccupied = this.occupiedDates.has(dateStr) || dateStr > todayStr;
    return isOccupied ? 'occupied-date' : '';
  };

  async interprete(): Promise<void> {
    this.isLoading = true;
    this.dream.date = `${this.selectedDate.getMonth() + 1}/${this.selectedDate.getDate()}/${this.selectedDate.getFullYear()}`;
    if (this.dream.title.length === 0 || this.dream.date.length === 0 || this.dream.description.length === 0) {
      this.translate.get('FILL_ALL_FIELDS').subscribe((translatedMessage: string) => {
        this.showCustomAlert(translatedMessage);
      });
      this.isLoading = false;
      return;
    }

    const personalitiesSelect = document.getElementById('dreamPersonalities') as HTMLIonSelectElement;
    const selectedPersonalitiesIds = personalitiesSelect.value || [];
    const selectedPersonalities = this.personalities.filter(personality =>
      selectedPersonalitiesIds.includes(personality.name)
    );

    this.dream.scales.positiveNegative = Number((document.getElementById('positiveNegativeScale') as HTMLInputElement).value || 0);
    this.dream.scales.creativeBoring = Number((document.getElementById('creativeBoringScale') as HTMLInputElement).value || 0);
    this.dream.scales.emotionalDry = Number((document.getElementById('emotionalDryScale') as HTMLInputElement).value || 0);
    const interpretDream = (document.getElementById('interpretDreamCheck') as HTMLInputElement).checked;
    const generateImage = (document.getElementById('generateImageCheck') as HTMLInputElement).checked;

    try {
      let getInterpretation = '';
      let getImageUrl = '';

      if (interpretDream) {
        getInterpretation = await this.dreamService.getDreamInterpretation(this.dream.description, selectedPersonalities);
      }

      if (generateImage) {
        getImageUrl = await this.dreamImageApiService.createDreamImage(this.dream.description, selectedPersonalities);
      }

      this.dream.interpretation = getInterpretation;
      this.dream.dreamImage = getImageUrl;
      this.dream.year = new Date(this.dream.date).getFullYear();
      this.dream.month = new Date(this.dream.date).toLocaleString('en-US', { month: 'long' });
      this.dream.dreamId = await this.saveDream(this.dream);
      if (this.dream.dreamId) {
        localStorage.setItem("dreamId", this.dream.dreamId);
      }
      await this.router.navigate(['/dreamsummary']);
    } catch (error) {
      this.showCustomAlert('DREAM_FAILURE')
    } finally {
      this.isLoading = false;
    }
  }

  loadOccupiedDates(): void {
    this.authService.user$.pipe(take(1)).subscribe(user => {
      if (user) {
        this.dreamStorageService.fetchDreamsForUser(user.uid).then(snapshot => {
          this.occupiedDates = new Set(
            snapshot.docs.map(doc => doc.data()['date'])
              .map((date: string) => {
                const parts = date.split('/');
                return `${parts[2]}-${('0' + parts[0]).slice(-2)}-${('0' + parts[1]).slice(-2)}`;
              })
          );
        });
      }
    });
  }

  async showCustomAlert(message: string) {
    const alert = await this.alertController.create({
      message: message,
      buttons: ['OK'],
      cssClass: 'custom-alert'
    });
    await alert.present();
  }

  async saveDream(dream: Dream): Promise<string> {
    return new Promise((resolve, reject) => {
      this.authService.user$.pipe(take(1)).subscribe(async user => {
        if (user) {
          dream.userId = user.uid;
          try {
            if (dream.dreamImage) {
              const imageBlob = await this.dreamImageApiService.downloadImageBlob(dream.dreamImage);
              dream.dreamImage = await this.imageStorageService.saveImage(imageBlob);
            }

            dream.dreamId = await this.dreamStorageService.saveDream(dream);
            this.translate.get('DREAM_SAVED').subscribe((translatedMessage: string) => {
              this.showCustomAlert(translatedMessage);
            });
            resolve(dream.dreamId);
          } catch (error) {
            console.error('Fehler beim Speichern des Traums:', error);
            reject(error);
          }
        } else {
          reject('Kein Benutzer angemeldet.');
        }
      });
    });
  }

}
