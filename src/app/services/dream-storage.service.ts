import { Injectable } from '@angular/core';
import { getFirestore, collection, addDoc, query, where, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { Dream } from "../models/dream-data";
import {Personality} from "../models/personality-data";
import {getDoc} from "@angular/fire/firestore";

@Injectable({
  providedIn: 'root',
})
export class DreamStorageService {
  private firestore = getFirestore();

  constructor() {}

  async saveDream(dreamData: Dream): Promise<string> {
    const dreamsRef = collection(this.firestore, 'dreams');
    const docRef = await addDoc(dreamsRef, dreamData);
    await updateDoc(doc(this.firestore, 'dreams', docRef.id), { dreamId: docRef.id });
    return docRef.id;
  }

  fetchDreamsForUser(userId: string) {
    const dreamsRef = collection(this.firestore, 'dreams');
    const q = query(dreamsRef, where('userId', '==', userId));
    return getDocs(q);
  }

  async deleteDream(dreamId: string | undefined): Promise<void> {
    if (!dreamId) {
      console.error('Ungültige Traum-ID zum Löschen');
      return;
    }

    try {
      await deleteDoc(doc(this.firestore, 'dreams', dreamId));
      console.log('Traum erfolgreich gelöscht');
    } catch (error) {
      console.error('Fehler beim Löschen des Traums:', error);
    }
  }



  async updateDream(dream: Dream): Promise<void> {
    if (!dream.dreamId) {
      console.error('Ungültige Traum-ID zum Aktualisieren');
      return;
    }

    try {
      await updateDoc(doc(this.firestore, 'dreams', dream.dreamId), { ...dream });
      console.log('Traum erfolgreich aktualisiert');
    } catch (error) {
      console.error('Fehler beim Aktualisieren des Traums:', error);
    }
  }

  async getDreamById(dreamId: string): Promise<Dream | null> {
    if (!dreamId) {
      console.error('Ungültige Traum-ID');
      return null;
    }

    try {
      const dreamDoc = await getDoc(doc(this.firestore, 'dreams', dreamId));

      if (dreamDoc.exists()) {
        return { ...dreamDoc.data(), dreamId: dreamDoc.id } as Dream;
      } else {
        console.warn('Kein Traum mit dieser ID gefunden');
        return null;
      }
    } catch (error) {
      console.error('Fehler beim Abrufen des Traums:', error);
      return null;
    }
  }


}
