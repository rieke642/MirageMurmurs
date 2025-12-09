import { Injectable } from '@angular/core';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import {deleteObject} from "@angular/fire/storage";

@Injectable({
  providedIn: 'root',
})
export class ImageStorageService {
  private storage = getStorage();

  constructor() {}

  async saveImage(fileBlob: Blob): Promise<string> {
    const filePath = `uploadedImages/${new Date().getTime()}.jpg`;
    const storageRef = ref(this.storage, filePath);

    try {
      const uploadTask = await uploadBytes(storageRef, fileBlob);
      return await getDownloadURL(uploadTask.ref);
    } catch (error) {
      console.error('Fehler beim Speichern des Bilds und Verknüpfen mit Traum:', error);
      throw new Error('Fehler beim Speichern des Bilds.');
    }
  }

  async getImageUrlById(imageId: string): Promise<string | null> {
    try {
      const imageRef = ref(this.storage, imageId);
      return await getDownloadURL(imageRef);
    } catch (error) {
      console.error('Fehler beim Abrufen der Bild-URL:', error);
      throw new Error('Fehler beim Abrufen der Bild-URL.');
    }
  }

  async deleteImage(imageUrl: string | undefined): Promise<void> {
    if (!imageUrl) {
      console.error('Kein gültiger Bild-URL angegeben.');
      return;
    }

    try {
      const imageRef = ref(this.storage, imageUrl);
      await deleteObject(imageRef);
    } catch (error: any) {
      if (error.code === 'storage/object-not-found') {
        console.warn('Bild nicht gefunden, es wurde möglicherweise bereits gelöscht.');
        return;
      }
      console.error('Fehler beim Löschen des Bildes:', error);
    }
  }

}
