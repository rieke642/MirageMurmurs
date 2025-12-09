import { Injectable } from '@angular/core';
import { getFirestore, collection, query, where, getDocs } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { Observable, from } from 'rxjs';
import { Dream } from '../models/dream-data';
import { switchMap } from 'rxjs/operators';
import { AuthService } from "./auth.service";

@Injectable({
  providedIn: 'root'
})
export class StatisticAnalyseService {
  private firestore = getFirestore();
  private auth = getAuth();

  constructor(
    private authService: AuthService
  ) {}

  getDreamsForMonth(year: number, month: string): Observable<Dream[]> {
    return this.authService.user$.pipe(
      switchMap(user => {
        if (user) {
          const dreamsRef = collection(this.firestore, 'dreams');
          const dreamsQuery = query(
            dreamsRef,
            where('month', '==', month),
            where('year', '==', year),
            where('userId', '==', user.uid)
          );

          return from(getDocs(dreamsQuery)).pipe(
            switchMap(snapshot => {
              const dreams = snapshot.docs.map(doc => doc.data() as Dream);
              return [dreams];
            })
          );
        } else {
          return [];
        }
      })
    );
  }
}
