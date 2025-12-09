import { Injectable } from '@angular/core';
import {getFirestore, collection, addDoc, query, where, getDocs, deleteDoc, updateDoc, doc} from 'firebase/firestore';
import { Observable, from } from 'rxjs';
import { Personality } from '../models/personality-data';
import { AuthService } from './auth.service';
import { switchMap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class PersonalityStorageService {
  private firestore = getFirestore();

  constructor(private authService: AuthService) {}

  async savePersonality(personalityData: Personality): Promise<string> {
    const personalitiesRef = collection(this.firestore, 'personalities');
    const docRef = await addDoc(personalitiesRef, personalityData);
    await updateDoc(doc(this.firestore, 'personalities', docRef.id), { id: docRef.id });
    return docRef.id;
  }

  getPersonalities(): Observable<Personality[]> {
    return this.authService.user$.pipe(
      switchMap((user) => {
        if (!user) {
          throw new Error('No user logged in');
        }

        const personalitiesRef = collection(this.firestore, 'personalities');
        const personalitiesQuery = query(
          personalitiesRef,
          where('userId', '==', user.uid)
        );

        return from(getDocs(personalitiesQuery)).pipe(
          switchMap(snapshot => {
            const personalities = snapshot.docs.map(doc => doc.data() as Personality);
            return [personalities];
          })
        );
      })
    );
  }

  async deletePersonality(personalityId: string | undefined): Promise<void> {
    if (!personalityId) {
      console.error('Ungültige Personality-ID zum Löschen');
      return;
    }

    try {
      await deleteDoc(doc(this.firestore, 'personalities', personalityId));
      console.log('Personality erfolgreich gelöscht');
    } catch (error) {
      console.error('Fehler beim Löschen der Personality:', error);
    }
  }

  async updatePersonality(personality: Personality): Promise<void> {
    console.log(personality.appearance);
    if (!personality.id) {
      console.error('Ungültige Personality-ID zum Aktualisieren');
      return;
    }

    try {
      await updateDoc(doc(this.firestore, 'personalities', personality.id), { ...personality });
      console.log('Personality erfolgreich aktualisiert');
    } catch (error) {
      console.error('Fehler beim Aktualisieren der Personality:', error);
    }
  }
}
