import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { Personality } from '../models/personality-data';

@Injectable({
  providedIn: 'root',
})
export class DreamImageApiService {
  private apiUrl: string = '';
  constructor() {}

  async createDreamImage(dreamDescription: string, personalities: Personality[]): Promise<string> {
    try {
      const personalitiesText =
        personalities.length > 0
          ? `Beschreibung der Personen im Traum: ${personalities
            .map((p) => `${p.name} (Rolle: ${p.role}, Aussehen: ${p.appearance})`)
            .join(', ')}`
          : '';

      const promptWithPersonalities = `${dreamDescription} ${personalitiesText}`;

      const requestBody = {
        prompt: promptWithPersonalities,
      };

      const response = await fetch(`${this.apiUrl}/generate-image`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Fehler beim Server:', errorText);
        throw new Error('Fehler beim Abrufen des Bildes');
      }

      const data = await response.json();
      const imageUrl = data?.imageUrl;

      if (imageUrl) {
        localStorage.setItem('dreamImage', imageUrl);
        return imageUrl;
      } else {
        return 'Kein Bild verfügbar.';
      }
    } catch (error) {
      console.error('Fehler beim Generieren des Bildes:', error);
      return 'Ein Fehler ist aufgetreten. Bitte versuche es später erneut.';
    }
  }

  async downloadImageBlob(imageUrl: string | null): Promise<Blob> {
    if (!imageUrl) {
      throw new Error('Fehler beim Herunterladen des Bildes: URL fehlt.');
    }

    try {
      const response = await fetch(`${this.apiUrl}/proxy-image?url=${encodeURIComponent(imageUrl)}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Fehler beim Herunterladen des Bildes: ${response.statusText}`);
      }

      const blob = await response.blob();
      console.log("Image Blob erfolgreich heruntergeladen:", blob);

      return blob;
    } catch (error) {
      console.error('Download-Fehler:', error);
      throw new Error('Fehler beim Abrufen des Bildes');
    }
  }

}
