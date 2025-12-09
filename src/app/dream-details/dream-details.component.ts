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

@Component({
  selector: 'app-dream-details',
  templateUrl: './dream-details.component.html',
  styleUrls: ['./dream-details.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    NgIf,
    TranslatePipe
  ]
})
export class DreamDetailsComponent implements OnInit  {
  @Input() dreamId: string | undefined;
  selectedDream: Dream | null = null;

  constructor(private modalController: ModalController, private router: Router,
              private imageStorageService: ImageStorageService, private dreamStorageService: DreamStorageService) {}

  async ngOnInit(): Promise<void> {
    if (this.dreamId) {
      this.selectedDream = await this.dreamStorageService.getDreamById(this.dreamId);
    }

    if (this.selectedDream?.dreamImage) {
      try {
        const imageUrl = await this.imageStorageService.getImageUrlById(this.selectedDream.dreamImage);
        if (imageUrl) {
          this.selectedDream.dreamImage = imageUrl;
        }
      } catch (error) {
        console.error('Fehler beim Laden der Bild-URL:', error);
      }
    }
  }

  dismiss() {
    this.modalController.dismiss();
  }

  goToDreamSummary() {
    localStorage.removeItem("dreamId");
    if (this.dreamId != null) {
      localStorage.setItem("dreamId", this.dreamId);
    }
    this.router.navigate(['/dreamsummary']);
    this.modalController.dismiss();
  }
}
