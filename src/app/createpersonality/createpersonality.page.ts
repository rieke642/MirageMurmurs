import { Component } from '@angular/core';
import { PersonalityStorageService } from '../services/personality-storage.service';
import { Personality } from "../models/personality-data";
import { AuthService } from "../services/auth.service";
import {AlertController} from "@ionic/angular";
import {Router} from "@angular/router";
import {TranslateService} from "@ngx-translate/core";

@Component({
    selector: 'app-createpersonality',
    templateUrl: './createpersonality.page.html',
    styleUrls: ['./createpersonality.page.scss'],
    standalone: false
})
export class CreatepersonalityPage {
  personality: Personality = {
    id: '',
    name: '',
    appearance: '',
    traits: '',
    role: '',
    createdAt: new Date(),
    userId: ''
  };


  constructor(
    private personalityStorageService: PersonalityStorageService,
    private authService: AuthService,
    private translate: TranslateService,
    private alertController: AlertController,
    private router: Router
  ) {}

  savePersonality(): void {
    if (this.personality.name === "" || this.personality.appearance === "" || this.personality.traits === "" || this.personality.role === "") {
      this.translate.get('FILL_PERSONALITY_FIELDS').subscribe((translatedMessage: string) => {
        this.showCustomAlert(translatedMessage);
      });
    } else {
      this.authService.user$.subscribe(user => {
        if (user) {
          this.personality.userId = user.uid;
          this.personalityStorageService
            .savePersonality({...this.personality, createdAt: new Date()})
            .then(() => {
              this.resetForm();
              this.translate.get('SUCCESS_MESSAGE').subscribe((translatedMessage: string) => {
                this.showCustomAlert(translatedMessage);
              });
              this.router.navigate(['/personalities']);
            })
            .catch((error) => {
              console.error('Error saving personality:', error);
            });
        } else {
          console.error('No user logged in.');
        }
      });
    }
  }

  async showCustomAlert(message: string) {
    const alert = await this.alertController.create({
      message: message,
      buttons: ['OK'],
      cssClass: 'custom-alert'
    });
    await alert.present();
  }


  resetForm(): void {
    this.personality = {
      id: '',
      name: '',
      appearance: '',
      traits: '',
      role: '',
      createdAt: new Date(),
      userId: ''
    };
  }
}
