import {Component, Input, OnInit} from '@angular/core';
import {IonicModule, ModalController} from "@ionic/angular";
import { NgModule } from '@angular/core';
import {CommonModule, NgIf} from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Dream } from '../models/dream-data';
import {Router} from "@angular/router";
import {ImageStorageService} from "../services/image-storage.service";
import {TranslatePipe} from "@ngx-translate/core";
import {DreamStorageService} from "../services/dream-storage.service";
import {Personality} from "../models/personality-data";
import {PersonalityStorageService} from "../services/personality-storage.service";

@Component({
  selector: 'app-dream-details',
  templateUrl: './personality-details.component.html',
  styleUrls: ['./personality-details.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    TranslatePipe,
    FormsModule
  ]
})
export class PersonalityDetailsComponent {
  @Input() personality!: Personality;

  constructor(
    private modalController: ModalController,
    private personalityStorageService: PersonalityStorageService
  ) {}

  async save(): Promise<void> {
    try {
      if (this.personality.id) {
        await this.personalityStorageService.updatePersonality(this.personality);
        await this.modalController.dismiss();
      }
    } catch (error) {
      console.error('Fehler beim Speichern:', error);
    }
  }
}
